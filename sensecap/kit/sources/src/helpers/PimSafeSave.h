#pragma once

// PIM Mesh repeater: replace a settings file without a moment where it is gone.
// The stock code removes the file, then writes it again: a reset in between
// loses it. Here the new content goes to "<name>.new", is checked, and then
// takes the place of the old file in one step.

#include <stdint.h>
#include <stdio.h>

namespace pim_repeater {

template <typename FS, typename Writer>
bool writeChecked(FS* fs, const char* path, uint8_t write_mode, Writer& writeContent) {
  fs->remove(path);
  uint32_t written = 0;
  bool ok = false;
  {
    auto f = fs->open(path, write_mode);
    if (f) {
      ok = writeContent(f);
      f.flush();
      written = f.size();
      f.close();
    }
  }
  if (ok) {   // read the size back: a full disk may only show up here
    auto f = fs->open(path);
    ok = f && f.size() == written;
    if (f) f.close();
  }
  return ok;
}

template <typename FS, typename Writer>
bool safeSave(FS* fs, const char* path, uint8_t write_mode, Writer writeContent) {
  char tmp[40];
  int n = snprintf(tmp, sizeof(tmp), "%s.new", path);
  if (n < 0 || n >= (int)sizeof(tmp)) return false;

  if (writeChecked(fs, tmp, write_mode, writeContent) && fs->rename(tmp, path)) return true;
  fs->remove(tmp);

  // Old and new together may not fit. The packet log is the first thing to give up.
  if (fs->exists("/packet_log")) {
    fs->remove("/packet_log");
    if (writeChecked(fs, tmp, write_mode, writeContent) && fs->rename(tmp, path)) return true;
    fs->remove(tmp);
  }

  // Still no room: do what the stock code does, or the new setting would be refused.
  return writeChecked(fs, path, write_mode, writeContent);
}

}  // namespace pim_repeater
