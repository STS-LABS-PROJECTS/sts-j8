// STS-J8 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// Port of the STS-J8 v8ui brain (see J8Brain.h). Names follow ui/src/device.js, line by line.
#include "J8Brain.h"
#include <algorithm>
#include <cmath>
#include <cstring>

static int jsRound(double x) { return (int) std::floor(x + 0.5); }   // Math.round

J8Brain::J8Brain(J8Gen& e) : mE(e)
{
  for (int i = 0; i < kNumParams; i++) { mVals[i] = kJ8Params[i].init; mGen[i] = kJ8Params[i].gen ? mE.paramIndex(kJ8Params[i].gen) : -1; }
  gBend = mE.paramIndex("bend"); gWheel = mE.paramIndex("wheel"); gUdet = mE.paramIndex("udet"); gUgain = mE.paramIndex("ugain");
  mE.bind("meter", mMeter, kJ8MeterBuf); mE.bind("vtab", mVtab, kJ8VtabBuf);
  std::memset(mPhys, 0, sizeof mPhys);
}

void J8Brain::reset(double fs)
{
  mE.reset(fs);
  std::memset(mMeter, 0, sizeof mMeter); std::memset(mVtab, 0, sizeof mVtab);
  for (int i = 0; i < kJ8Voices; i++) { mV[i] = Voice(); mVtab[i * kJ8VtStride] = 60; }
  mClock = 0; mNKeys[0] = mNKeys[1] = 0; std::memset(mPhys, 0, sizeof mPhys);
  for (int i = 0; i < kNumParams; i++) forward(i);
  brainReset();
}

void J8Brain::forward(int idx) { const J8ParamSpec& p = kJ8Params[idx]; if (mGen[idx] >= 0) mE.setIndex(mGen[idx], mVals[idx] * p.scale + p.off); }
void J8Brain::setParam(int idx, double v)
{
  if (idx < 0 || idx >= kNumParams) return;
  const double was = mVals[idx]; mVals[idx] = v; forward(idx);
  if (was != v) changed(idx);
}
void J8Brain::changed(int k)
{
  if (k == kKmode || k == kAssign) brainReset();
  else if (k == kUHold) holdChanged(0); else if (k == kLHold) holdChanged(1);
  else if (k == kUdet) setGen(gUdet, jsRound(mVals[kAssign]) == 1 ? mVals[kUdet] / 100 : 0);
}

// ---- ui/src/device.js ------------------------------------------------------------------------------------------
int J8Brain::pool(int lay, int* out) const
{
  if (jsRound(mVals[kKmode]) == 0) { for (int i = 0; i < 8; i++) out[i] = i; return 8; }
  for (int i = 0; i < 4; i++) out[i] = (lay ? 4 : 0) + i; return 4;
}
int J8Brain::assign() const { return jsRound(mVals[kAssign]); }
bool J8Brain::active(int v) const { return mMeter[kJ8MVoice + v * kJ8MVStride] > 0.00001; }
void J8Brain::put(int v, bool attack)
{
  const Voice& x = mV[v]; double* r = mVtab + v * kJ8VtStride;
  r[0] = x.note < 0 ? 60 : x.note; r[1] = x.vel; r[2] = x.gate; r[4] = x.lay;
  if (attack) r[3] = (double) ((int) r[3] + 1);
}
void J8Brain::start(int v, int note, double vel, int lay) { mV[v].note = note; mV[v].vel = vel; mV[v].gate = 1; mV[v].lay = lay; mV[v].at = ++mClock; put(v, true); }
void J8Brain::stop(int v) { if (mV[v].gate) { mV[v].gate = 0; mV[v].off = ++mClock; put(v, false); } }
void J8Brain::mode() { setGen(gUdet, assign() == 1 ? mVals[kUdet] / 100 : 0); }
double J8Brain::uniLevel(int lay) const
{
  int p[8]; const int np = pool(lay, p), n = std::max(1, mNKeys[lay]), per = std::max(1, np / n);
  return std::pow((double) per, -0.3);
}
void J8Brain::unison(int lay, bool attack)
{
  int p[8]; const int np = pool(lay, p), nk = mNKeys[lay];
  if (!nk) { for (int j = 0; j < np; j++) stop(p[j]); return; }
  const Key* keys = mKeys[lay] + std::max(0, nk - np); const int n = std::min(nk, np);   // held.slice(-p.length)
  setGen(gUgain, uniLevel(lay));
  for (int j = 0; j < np; j++)
  {
    const Key& k = keys[j % n]; const int v = p[j];
    if (attack || !mV[v].gate) start(v, k.n, k.v, lay); else if (mV[v].note != k.n) { mV[v].note = k.n; put(v, false); }
  }
}
void J8Brain::solo(int lay, bool wasHeld)
{
  int p[8]; pool(lay, p); const int v = p[0], nk = mNKeys[lay];
  if (!nk) { stop(v); return; }
  const Key& k = mKeys[lay][nk - 1];
  if (wasHeld && mV[v].gate) { mV[v].note = k.n; put(v, false); } else start(v, k.n, k.v, lay);
}
void J8Brain::polyOn(int lay, int n, double vel)
{
  int p[8]; const int np = pool(lay, p); int v = -1, j; const bool a2 = assign() == 3;
  for (j = 0; j < np && v < 0; j++) if (mV[p[j]].note == n && mV[p[j]].lay == lay && (mV[p[j]].gate || active(p[j]))) v = p[j];
  if (v < 0 && a2) { for (j = 0; j < np; j++) if (!mV[p[j]].gate && (v < 0 || mV[p[j]].off > mV[v].off)) v = p[j]; }
  if (v < 0) { for (j = 0; j < np; j++) if (!mV[p[j]].gate && !active(p[j]) && (v < 0 || mV[p[j]].off < mV[v].off)) v = p[j]; }
  if (v < 0) { for (j = 0; j < np; j++) if (!mV[p[j]].gate && (v < 0 || mV[p[j]].off < mV[v].off)) v = p[j]; }
  if (v < 0) { v = p[0]; for (j = 1; j < np; j++) if (mV[p[j]].at < mV[v].at) v = p[j]; }
  start(v, n, vel, lay);
}
void J8Brain::polyOff(int lay, int n) { int p[8]; const int np = pool(lay, p); for (int j = 0; j < np; j++) if (mV[p[j]].gate && mV[p[j]].note == n && mV[p[j]].lay == lay) stop(p[j]); }
void J8Brain::removeKey(int lay, int n) { int& c = mNKeys[lay]; int w = 0; for (int i = 0; i < c; i++) if (mKeys[lay][i].n != n) mKeys[lay][w++] = mKeys[lay][i]; c = w; }
void J8Brain::down(int lay, int n, double vel)
{
  const bool was = mNKeys[lay] > 0; const int a = assign();
  removeKey(lay, n); if (mNKeys[lay] < 128) mKeys[lay][mNKeys[lay]++] = Key { n, vel };
  setGen(gUgain, a == 1 ? uniLevel(lay) : 1);
  if (a == 0) solo(lay, was); else if (a == 1) unison(lay, true); else polyOn(lay, n, vel);
}
void J8Brain::up(int lay, int n)
{
  const int a = assign(); removeKey(lay, n);
  if (a == 0) solo(lay, true); else if (a == 1) unison(lay, false); else polyOff(lay, n);
}
void J8Brain::keyOn(int n, double vel)
{
  mode();
  const int m = jsRound(mVals[kKmode]);
  if (m == 0) { mPhys[0][n] = true; down(0, n, vel); }
  else if (m == 1) { mPhys[0][n] = true; down(0, n, vel); mPhys[1][n] = true; down(1, n, vel); }
  else { const int lay = n < jsRound(mVals[kSplit]) ? 1 : 0; mPhys[lay][n] = true; down(lay, n, vel); }
}
void J8Brain::keyOff(int n)
{
  for (int lay = 0; lay < 2; lay++) { if (!mPhys[lay][n]) continue; mPhys[lay][n] = false; if (mVals[lay ? kLHold : kUHold] > 0.5) continue; up(lay, n); }
}
void J8Brain::holdChanged(int lay)
{
  if (mVals[lay ? kLHold : kUHold] > 0.5) return;
  Key copy[128]; const int n = mNKeys[lay]; std::memcpy(copy, mKeys[lay], sizeof(Key) * n);
  for (int i = 0; i < n; i++) if (!mPhys[lay][copy[i].n]) up(lay, copy[i].n);
}
void J8Brain::brainReset() { allOff(); mode(); setGen(gUgain, 1); }
void J8Brain::allOff() { mNKeys[0] = mNKeys[1] = 0; std::memset(mPhys, 0, sizeof mPhys); for (int j = 0; j < kJ8Voices; j++) stop(j); }

// ---- the keys (ui/src/device.js) ---------------------------------------------------------------------------------
void J8Brain::midinote(int n, int v)
{
  if (n < 0 || n > 127) return;
  if (v > 0) keyOn(n, v / 127.0); else keyOff(n);
}
void J8Brain::bend(double c) { setGen(gBend, std::max(-1.0, std::min(1.0, c))); }
void J8Brain::cc(int n, int v)
{
  if (n == 1) setGen(gWheel, v / 127.0);
  else if ((n == 123 || n == 120) && v == 0) allOff();
}
void J8Brain::allNotesOff() { allOff(); }

