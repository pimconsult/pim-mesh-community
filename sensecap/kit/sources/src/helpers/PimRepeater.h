#pragma once

// PIM Mesh repeater rules (built only with -D PIM_REPEATER).
// Plain logic without hardware access, so it runs in the native tests.

#include <stdint.h>
#include <string.h>

namespace pim_repeater {

// Two short presses, then a long one. A plain long press does nothing.
class PowerGesture {
public:
  enum Event { NONE, HOLDING, CANCELLED, CONFIRMED };

  static constexpr uint32_t DEBOUNCE_MS = 30;
  static constexpr uint32_t SHORT_MAX_MS = 800;
  static constexpr uint32_t GAP_MAX_MS = 1500;
  static constexpr uint32_t HOLD_MS = 5000;

  Event update(bool pressed, uint32_t now) {
    if (pressed != _raw) {
      _raw = pressed;
      _raw_at = now;
    }
    if (_raw != _stable && (uint32_t)(now - _raw_at) >= DEBOUNCE_MS) {
      _stable = _raw;
      return _stable ? onPress(now) : onRelease(now);
    }
    if (_stable && _armed && (uint32_t)(now - _changed_at) >= HOLD_MS) {
      _armed = false;
      _shorts = 0;
      return CONFIRMED;
    }
    return NONE;
  }

private:
  bool _raw = false, _stable = false, _armed = false;
  uint8_t _shorts = 0;
  uint32_t _raw_at = 0, _changed_at = 0;

  Event onPress(uint32_t now) {
    if (_shorts && (uint32_t)(now - _changed_at) > GAP_MAX_MS) _shorts = 0;
    _changed_at = now;
    _armed = _shorts == 2;
    return _armed ? HOLDING : NONE;
  }

  Event onRelease(uint32_t now) {
    const bool was_armed = _armed;
    const bool is_short = (uint32_t)(now - _changed_at) <= SHORT_MAX_MS;
    _changed_at = now;
    _armed = false;
    _shorts = (!was_armed && is_short && _shorts < 2) ? _shorts + 1 : 0;
    return was_armed ? CANCELLED : NONE;
  }
};

// An empty password would turn a blank login into an admin login, and
// "password" is the published MeshCore default.
inline bool isSettablePassword(const char* pw) {
  return pw && strlen(pw) >= 8 && strcmp(pw, "password") != 0;
}
inline bool adminLoginAllowed(const char* stored) { return stored && stored[0] != 0; }

// Country presets. Radio values: api.meshcore.nz suggested settings, 26/12/2026
// (BE and FR have no entry of their own and use EU/UK Narrow; LU: laru.lu).
struct Country {
  const char* code;
  float freq, bw;
  uint8_t sf, cr;
  bool belgian_limits;   // meshcore.radio-actief.be/sysops, November 2026
};
inline const Country* findCountry(const char* code) {
  static const Country table[] = {
    {"be", 869.618f, 62.5f, 8, 8, true},
    {"fr", 869.618f, 62.5f, 8, 8, false},
    {"lu", 869.618f, 62.5f, 8, 8, false},
    {"nl", 869.618f, 62.5f, 7, 5, false},
  };
  for (const auto& c : table) if (code && strcmp(code, c.code) == 0) return &c;
  return nullptr;
}

// The board has no battery-backed clock. Without this it restarts in May 2024
// and other nodes drop its adverts as replays.
constexpr uint32_t CLOCK_MIN = 1767225600UL;        // 1 Jan 2026
constexpr uint32_t CLOCK_MAX = 2524608000UL;        // 1 Jan 2050
constexpr uint32_t CLOCK_SAVE_SECS = 24UL * 3600UL;   // flash wear: about 365 erases a year
inline bool clockPlausible(uint32_t t) { return t >= CLOCK_MIN && t < CLOCK_MAX; }
inline bool clockShouldRestore(uint32_t now, uint32_t saved) { return clockPlausible(saved) && saved > now; }
inline bool clockShouldSave(uint32_t now, uint32_t saved) {
  if (!clockPlausible(now)) return false;
  if (!clockPlausible(saved)) return true;
  return now >= saved + CLOCK_SAVE_SECS || saved >= now + CLOCK_SAVE_SECS;   // or set back, by GPS for instance
}

// A discovery reply waits a random time that grows with "txdelay". MeshMapper only
// listens for 7 s, and the call, the reply and a busy channel can add 1 to 2 s
// to this wait. So it never goes past 4 s here.
constexpr uint32_t DISCOVER_WAIT_MAX_MS = 4000;
inline uint32_t discoverWaitMax(uint32_t airtime_ms, float txdelay) {
  const float w = 20.0f * airtime_ms * txdelay;   // same spread as MeshCore: 4 x 5 airtimes
  return w > 0 ? (w < DISCOVER_WAIT_MAX_MS ? (uint32_t)w : DISCOVER_WAIT_MAX_MS) : 0;
}

// Receiver protection against a strong signal next to the channel (MeshCore #3824 and #4172).
// A3 is the one from ST's own driver: it kept more weak packets than B5 on the boards tested there.
enum RxGuard : uint8_t { RX_GUARD_OFF = 0, RX_GUARD_B5 = 1, RX_GUARD_A3 = 2, RX_GUARD_COUNT = 3 };
inline const char* rxGuardName(uint8_t g) {
  static const char* const names[] = {"off", "b5", "a3"};
  return g < RX_GUARD_COUNT ? names[g] : "?";
}
inline bool parseRxGuard(const char* s, uint8_t& out) {
  for (uint8_t g = 0; s && g < RX_GUARD_COUNT; g++) {
    if (strcmp(s, rxGuardName(g)) == 0) { out = g; return true; }
  }
  return false;
}
// Both registers are always written, so that changing the choice leaves nothing behind.
constexpr uint8_t RX_A3_DEFAULT = 0x20;   // chip value after a reset
inline uint8_t rxGuardA3(uint8_t guard, uint8_t reg) { return guard == RX_GUARD_A3 ? (reg & 0x01) : (reg | RX_A3_DEFAULT); }
inline uint8_t rxGuardB5(uint8_t guard, uint8_t reg) { return guard == RX_GUARD_B5 ? (reg | 0x01) : (reg & ~0x01); }

// The firmware may believe that the radio listens while the chip has stopped (idea from MeshCore #2933).
// Asks the chip every 10 s: twice wrong restarts reception, still wrong resets the receiver.
class RxWatch {
public:
  enum Action { NONE, RESTART_RX, RESET_RX };
  static constexpr uint32_t CHECK_MS = 10000;

  bool due(uint32_t now) {
    if ((uint32_t)(now - _last) < CHECK_MS) return false;
    _last = now;
    return true;
  }
  Action check(bool chip_listens) {
    if (chip_listens) { _bad = 0; return NONE; }
    if (_bad < 255) _bad++;
    if (_bad == 1) return NONE;            // could be the short moment between two modes
    if (_bad == 2) { events++; return RESTART_RX; }
    return RESET_RX;
  }
  uint32_t events = 0;

private:
  uint32_t _last = 0;
  uint8_t _bad = 0;
};

// "radio.scan <start MHz> <step kHz>": noise per frequency, receive only.
struct ScanPlan {
  static constexpr int POINTS = 12;
  float start = 0, step = 0;   // MHz
  float at(int i) const { return start + i * step; }
};
inline bool parseScan(float start_mhz, float step_khz, ScanPlan& out) {
  if (!(start_mhz >= 780.0f) || !(step_khz >= 25.0f) || !(step_khz <= 15000.0f)) return false;
  ScanPlan p;
  p.start = start_mhz;
  p.step = step_khz / 1000.0f;
  if (p.at(ScanPlan::POINTS - 1) > 960.0f) return false;   // chip limit
  out = p;
  return true;
}
// Sorts in place. Median: steady noise. Highest: short bursts.
inline void medianAndMax(int16_t* v, int n, int16_t& median, int16_t& highest) {
  for (int i = 1; i < n; i++) {
    int16_t k = v[i];
    int j = i - 1;
    for (; j >= 0 && v[j] > k; j--) v[j + 1] = v[j];
    v[j + 1] = k;
  }
  median = v[n / 2];
  highest = v[n - 1];
}

}  // namespace pim_repeater
