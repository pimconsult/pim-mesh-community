#pragma once

#include <RadioLib.h>

// Full receiver reset for all SX126x-family chips (SX1262, SX1268, LLCC68, STM32WLx).
// Warm sleep powers down analog, Calibrate(0x7F) refreshes ADC/PLL/image calibration,
// then re-applies RX settings that calibration may reset.
#ifdef PIM_REPEATER
// A sleeping chip holds BUSY high and only wakes on a chip select edge. If the wake-up is sent
// while it is still falling asleep it is ignored, and every later command waits 1 s and is dropped:
// about 15 s without radio, seen on a SenseCAP P1-Pro. So: sleep from standby, then check the wake-up.
// Returns the number of extra wake-ups needed.
inline uint8_t sx126xSleepAndWake(SX126x* radio) {
  radio->standby(RADIOLIB_SX126X_STANDBY_RC, true);   // the datasheet allows SetSleep only from standby
  radio->sleep(true);
  uint8_t tries = 0;
  for (;;) {
    radio->mod->SPIwriteStream((uint16_t)RADIOLIB_SX126X_CMD_NOP, NULL, 0, false, false);
    const uint32_t from = millis();
    while (radio->mod->hal->digitalRead(radio->mod->getGpio()) && millis() - from < 10) radio->mod->hal->yield();
    if (!radio->mod->hal->digitalRead(radio->mod->getGpio()) || tries == 10) break;
    tries++;
  }
  radio->standby(RADIOLIB_SX126X_STANDBY_RC, false);
#ifdef SX126X_DIO3_TCXO_VOLTAGE
  radio->setTCXO(SX126X_DIO3_TCXO_VOLTAGE);           // else calibration runs without its clock (XOSC_START_ERR)
#endif
  return tries;
}
#endif

inline uint8_t sx126xResetAGC(SX126x* radio, bool rx_boost_gain) {
  uint8_t tries = 0;
#ifdef PIM_REPEATER
  tries = sx126xSleepAndWake(radio);
#else
  radio->sleep(true);
  radio->standby(RADIOLIB_SX126X_STANDBY_RC, true);
#endif

  uint8_t calData = RADIOLIB_SX126X_CALIBRATE_ALL;
  radio->mod->SPIwriteStream(RADIOLIB_SX126X_CMD_CALIBRATE, &calData, 1, true, false);
  radio->mod->hal->delay(5);
  uint32_t start = millis();
  while (radio->mod->hal->digitalRead(radio->mod->getGpio())) {
    if (millis() - start > 50) break;
    radio->mod->hal->yield();
  }

  // Calibrate(0x7F) defaults image calibration to 902-928MHz band.
  // Re-calibrate for the actual operating frequency.
  radio->calibrateImage(radio->freqMHz);

#ifdef SX126X_DIO2_AS_RF_SWITCH
  radio->setDio2AsRfSwitch(SX126X_DIO2_AS_RF_SWITCH);
#endif
  // always reapply: the gain may have been changed at runtime even when no build default is set
  radio->setRxBoostedGainMode(rx_boost_gain);
  return tries;
}
