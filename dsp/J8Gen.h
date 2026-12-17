// STS-J8 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// The voice engine: written first in GenExpr for the instrument's Max for Live version and translated to C++; this is
// now its source. tools/j8-render.cpp renders it without a host (see the README).
#pragma once
#include <vector>
#include <cmath>
#include <algorithm>

/** a buffer the engine reads and writes: channels × length, channel-major (Buffer: bound by the owner; Data: owned) */
struct GxBuf { double* data = nullptr; int len = 0; int ch = 1; };

class J8Gen
{
public:
  static constexpr int kNumIn = 1, kNumOut = 2, kNumParams = 110;
  J8Gen();
  /** all state as when gen~ compiles: Params to their defaults, Histories to their initial values, Data to zero, the noise seed */
  void reset(double fs);
  /** sets a Param by name (clamped as gen~ does); false if unknown */
  bool set(const char* name, double v);
  int paramIndex(const char* name) const;          // -1 if unknown
  void setIndex(int i, double v);                  // clamped
  double getIndex(int i) const;
  static const char* paramName(int i);
  /** binds a Buffer (by its gen~ name) to memory the owner keeps; false if unknown */
  bool bind(const char* name, double* data, int len, int ch = 1);
  GxBuf* data(const char* name);                   // a Data, or nullptr
  void tick(const double* in_, double* out_);

  double fs_ = 48000;
  double g_u_w1 = 1.0;
  double g_u_r1 = 1.0;
  double g_u_w2 = 1.0;
  double g_u_tn2 = 0.0;
  double g_u_fn2 = 0.12;
  double g_u_low2 = 0.0;
  double g_u_sync = 0.0;
  double g_u_xmod = 0.0;
  double g_u_vmix = 0.5;
  double g_u_pwm = 0.0;
  double g_u_pwms = 1.0;
  double g_u_plfo = 0.0;
  double g_u_penv = 0.0;
  double g_u_pdst = 1.0;
  double g_u_hpf = 0.0;
  double g_u_cut = 0.7;
  double g_u_res = 0.0;
  double g_u_slope = 0.0;
  double g_u_fenv = 0.3;
  double g_u_fenvs = 0.0;
  double g_u_flfo = 0.0;
  double g_u_fkbd = 0.5;
  double g_u_vlev = 0.8;
  double g_u_vlfo = 0.0;
  double g_u_e1a = 0.0;
  double g_u_e1d = 0.45;
  double g_u_e1s = 0.4;
  double g_u_e1r = 0.3;
  double g_u_e1kf = 0.0;
  double g_u_e1pol = 0.0;
  double g_u_e2a = 0.0;
  double g_u_e2d = 0.5;
  double g_u_e2s = 1.0;
  double g_u_e2r = 0.3;
  double g_u_e2kf = 0.0;
  double g_u_lfow = 0.0;
  double g_u_lfor = 0.55;
  double g_u_lfod = 0.0;
  double g_u_glide = 0.0;
  double g_u_velf = 0.0;
  double g_u_vela = 0.3;
  double g_u_tr = 0.0;
  double g_l_w1 = 1.0;
  double g_l_r1 = 1.0;
  double g_l_w2 = 1.0;
  double g_l_tn2 = 0.0;
  double g_l_fn2 = 0.12;
  double g_l_low2 = 0.0;
  double g_l_sync = 0.0;
  double g_l_xmod = 0.0;
  double g_l_vmix = 0.5;
  double g_l_pwm = 0.0;
  double g_l_pwms = 1.0;
  double g_l_plfo = 0.0;
  double g_l_penv = 0.0;
  double g_l_pdst = 1.0;
  double g_l_hpf = 0.0;
  double g_l_cut = 0.7;
  double g_l_res = 0.0;
  double g_l_slope = 0.0;
  double g_l_fenv = 0.3;
  double g_l_fenvs = 0.0;
  double g_l_flfo = 0.0;
  double g_l_fkbd = 0.5;
  double g_l_vlev = 0.8;
  double g_l_vlfo = 0.0;
  double g_l_e1a = 0.0;
  double g_l_e1d = 0.45;
  double g_l_e1s = 0.4;
  double g_l_e1r = 0.3;
  double g_l_e1kf = 0.0;
  double g_l_e1pol = 0.0;
  double g_l_e2a = 0.0;
  double g_l_e2d = 0.5;
  double g_l_e2s = 1.0;
  double g_l_e2r = 0.3;
  double g_l_e2kf = 0.0;
  double g_l_lfow = 0.0;
  double g_l_lfor = 0.55;
  double g_l_lfod = 0.0;
  double g_l_glide = 0.0;
  double g_l_velf = 0.0;
  double g_l_vela = 0.3;
  double g_l_tr = 0.0;
  double g_age = 0.3;
  double g_tune = 0.0;
  double g_bend = 0.0;
  double g_bendv = 2.0;
  double g_bendf = 0.0;
  double g_wheel = 0.0;
  double g_wvco = 0.3;
  double g_wvcf = 0.0;
  double g_bal = 0.5;
  double g_spread = 0.3;
  double g_vol = 1.0;
  double g_voices = 8.0;
  double g_udet = 0.0;
  double g_ugain = 1.0;
  double g_cho = 0.0;
  double g_tempo = 120.0;
  double g_dlyon = 0.0;
  double g_dlydiv = 4.0;
  double g_dlyfb = 0.35;
  double g_dlymix = 0.25;
  double g_dlytone = 0.55;
  double g_dlypp = 1.0;
  double g_revon = 0.0;
  double g_revsize = 0.45;
  double g_revdamp = 0.5;
  double g_revmix = 0.22;
  double g_cwi = 0.0;
  double g_cph = 0.0;
  double g_dwi = 0.0;
  double g_dtime = 24000.0;
  double g_dlpl = 0.0;
  double g_dlpr = 0.0;
  double g_rwi = 0.0;
  double g_awi = 0.0;
  double g_rl0 = 0.0;
  double g_rl1 = 0.0;
  double g_rl2 = 0.0;
  double g_rl3 = 0.0;
  double g_alive = 0.0;
  double g_scpos = 0.0;
  double g_inited = 0.0;
  double g_firp = 0.0;
  std::vector<double> s_vs; GxBuf b_vs;
  std::vector<double> s_ls; GxBuf b_ls;
  std::vector<double> s_firl; GxBuf b_firl;
  std::vector<double> s_firr; GxBuf b_firr;
  std::vector<double> s_chb; GxBuf b_chb;
  std::vector<double> s_dyl; GxBuf b_dyl;
  std::vector<double> s_dyr; GxBuf b_dyr;
  std::vector<double> s_rv0; GxBuf b_rv0;
  std::vector<double> s_rv1; GxBuf b_rv1;
  std::vector<double> s_rv2; GxBuf b_rv2;
  std::vector<double> s_rv3; GxBuf b_rv3;
  std::vector<double> s_apa; GxBuf b_apa;
  std::vector<double> s_apb; GxBuf b_apb;
  GxBuf b_meter;
  GxBuf b_vtab;
private:
  unsigned int ns_ = 2463534242u;
  double noise_() { ns_ ^= ns_ << 13; ns_ ^= ns_ >> 17; ns_ ^= ns_ << 5; return ns_ / 2147483648.0 - 1.0; }
};
