#pragma once

#include "CustomSX1262.h"
#include "RadioLibWrappers.h"
#include "SX126xReset.h"

#ifndef USE_SX1262
#define USE_SX1262
#endif

class CustomSX1262Wrapper : public RadioLibWrapper {
public:
  CustomSX1262Wrapper(CustomSX1262& radio, mesh::MainBoard& board) : RadioLibWrapper(radio, board) { }

  void setParams(float freq, float bw, uint8_t sf, uint8_t cr) override {
    idle();  // standby while reconfiguring; the next recvRaw() restarts Rx
    ((CustomSX1262 *)_radio)->setFrequency(freq);
    ((CustomSX1262 *)_radio)->setSpreadingFactor(sf);
    ((CustomSX1262 *)_radio)->setBandwidth(bw);
    ((CustomSX1262 *)_radio)->setCodingRate(cr);
    updatePreamble(sf);
    PacketMillis pm = calcMaxPacketMillis(sf, bw, cr, preambleLengthForSF(sf));
    ((CustomSX1262 *)_radio)->setPreambleMillis(pm.preambleMillis);
    ((CustomSX1262 *)_radio)->setMaxPayloadMillis(pm.payloadMillis);
  }

  bool lastRxHadCRC() override {
    bool crc = true;
    ((CustomSX1262 *)_radio)->getLoRaRxHeaderInfo(NULL, &crc);
    return crc;
  }
  bool isReceivingPacket() override { 
    return ((CustomSX1262 *)_radio)->isReceiving();
  }
  float getCurrentRSSI() override {
    return ((CustomSX1262 *)_radio)->getRSSI(false);
  }
  float getLastRSSI() const override { return ((CustomSX1262 *)_radio)->getRSSI(); }
  float getLastSNR() const override { return ((CustomSX1262 *)_radio)->getSNR(); }

  float packetScore(float snr, int packet_len) override {
    int sf = ((CustomSX1262 *)_radio)->spreadingFactor;
    return packetScoreInt(snr, sf, packet_len);
  }
  uint8_t getSpreadingFactor() const override { return ((CustomSX1262 *)_radio)->spreadingFactor; }
  virtual void powerOff() override {
    ((CustomSX1262 *)_radio)->sleep(false);
  }

  bool supportsRxBoostedGain() const override { return true; }
  bool setRxBoostedGainMode(bool en) override {
    return ((CustomSX1262 *)_radio)->setRxBoostedGainMode(en) == RADIOLIB_ERR_NONE;
  }
  bool getRxBoostedGainMode() const override {
    return ((CustomSX1262 *)_radio)->getRxBoostedGainMode();
  }

  void doResetAGC() override {
  #ifdef PIM_REPEATER
    const uint32_t from = micros();
    pim_wakes += sx126xResetAGC((SX126x *)_radio, ((CustomSX1262 *)_radio)->rxBoostedGainMode);   // the wanted value, not the one read back
    ((CustomSX1262 *)_radio)->pimRestoreTxSetup();
    ((CustomSX1262 *)_radio)->applyAgcLockupFix();
    pim_reset_us = micros() - from;
    if (pim_reset_us > pim_reset_max_us) pim_reset_max_us = pim_reset_us;
    pim_resets++;
  #else
    sx126xResetAGC((SX126x *)_radio, getRxBoostedGainMode());
    ((CustomSX1262 *)_radio)->applyAgcLockupFix();
  #endif
  }

#ifdef PIM_REPEATER
  uint32_t pim_resets = 0, pim_reset_us = 0, pim_reset_max_us = 0, pim_wakes = 0;
  pim_repeater::RxWatch pim_watch;

  void loop() override {
    RadioLibWrapper::loop();
    if (!pim_watch.due(millis()) || !isInRecvMode() || isReceivingPacket()) return;
    switch (pim_watch.check(((CustomSX1262 *)_radio)->pimChipListens())) {
      case pim_repeater::RxWatch::RESTART_RX: idle(); break;   // the next recvRaw() restarts Rx
      case pim_repeater::RxWatch::RESET_RX:   resetAGC(); break;
      default: break;
    }
  }
  // About 1 s without reception, then back to the normal frequency. False while a packet is moving.
  bool pimScan(const pim_repeater::ScanPlan& plan, int16_t med[], int16_t top[]) {
    if (!isInRecvMode() || isReceivingPacket()) return false;
    CustomSX1262* r = (CustomSX1262 *)_radio;
    const float home = r->freqMHz;
    for (int i = 0; i < pim_repeater::ScanPlan::POINTS; i++) {
      int16_t v[30];
      idle();
      r->setFrequency(plan.at(i));
      r->startReceive();
      delay(20);                       // the reading climbs for about 8 ms after a start (MeshCore #2933)
      for (auto& s : v) { s = (int16_t)r->getRSSI(false); delay(2); }
      pim_repeater::medianAndMax(v, 30, med[i], top[i]);
    }
    idle();
    r->setFrequency(home);
    doResetAGC();                      // calibrate again for the normal frequency
    idle();                            // the next recvRaw() restarts Rx
    return true;
  }
  uint8_t pimRxGuard() const { return ((CustomSX1262 *)_radio)->pim_rx_guard; }
  void pimSetRxGuard(uint8_t guard) {
    ((CustomSX1262 *)_radio)->pim_rx_guard = guard;
    idle();
    ((CustomSX1262 *)_radio)->applyAgcLockupFix();
  }
  void pimDescribe(char* out, size_t len) { ((CustomSX1262 *)_radio)->pimDescribe(out, len); }
#endif
};
