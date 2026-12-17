// STS-J8 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// What the M4L STS-J8's v8ui brain does that a plugin must do with its editor closed (ui/src/device.js — key modes
// WHOLE / DUAL / SPLIT, assign modes SOLO / UNISON / POLY 1 / POLY 2, HOLD per layer — and ui/src/device.js changed / midinote
// / bend / cc): the eight voices and their layers, the voice table and the mod wheel. The plugin has no sequencer:
// every key plays the synth. It owns the buffers the engine reads and writes (meter, voice table). One thread at a time.
#pragma once
#include "J8Gen.h"
#include "J8Params.h"

class J8Brain
{
public:
  explicit J8Brain(J8Gen& e);
  /** the engine's state as when gen~ compiles, then the brain's bufnames(): every parameter, the voices */
  void reset(double fs);
  void setParam(int idx, double uiValue);         // UI units (key as in ui/params.json)
  void midinote(int n, int v);                    // v = 0: note off
  void bend(double c);                            // −1 … 1
  void cc(int n, int v);
  void allNotesOff();
  double val(int idx) const { return mVals[idx]; }
  const double* meter() const { return mMeter; }
private:
  struct Key { int n; double v; };
  struct Voice { int note = -1; double vel = 0; int gate = 0, lay = 0; double at = 0, off = 0; };
  void forward(int idx);
  void changed(int idx);
  // ui/src/device.js
  int pool(int lay, int* out) const;
  int assign() const;
  void put(int v, bool attack);
  void start(int v, int note, double vel, int lay);
  void stop(int v);
  bool active(int v) const;
  void mode();
  double uniLevel(int lay) const;
  void unison(int lay, bool attack);
  void solo(int lay, bool wasHeld);
  void polyOn(int lay, int n, double vel);
  void polyOff(int lay, int n);
  void down(int lay, int n, double vel);
  void up(int lay, int n);
  void keyOn(int n, double vel);
  void keyOff(int n);
  void holdChanged(int lay);
  void brainReset();
  void allOff();
  void removeKey(int lay, int n);
  void setGen(int i, double v) { if (i >= 0) mE.setIndex(i, v); }
  J8Gen& mE;
  double mVals[kNumParams];
  int mGen[kNumParams];
  int gBend = -1, gWheel = -1, gUdet = -1, gUgain = -1;
  Voice mV[kJ8Voices]; double mClock = 0;
  Key mKeys[2][128]; int mNKeys[2] = { 0, 0 };
  bool mPhys[2][128];
  double mMeter[kJ8MeterBuf] = {}, mVtab[kJ8VtabBuf] = {};
};
