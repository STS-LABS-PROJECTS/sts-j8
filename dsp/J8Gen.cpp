// STS-J8 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// The voice engine: written first in GenExpr for the instrument's Max for Live version and translated to C++; this is
// now its source. tools/j8-render.cpp renders it without a host (see the README).
#include "J8Gen.h"
#include <cstring>
#include <cmath>
#include <algorithm>

static inline double gx_min(double a, double b) { return a < b ? a : (b < a ? b : a); }
static inline double gx_max(double a, double b) { return a > b ? a : (b > a ? b : a); }
static inline double gx_sign(double x) { return x > 0 ? 1.0 : x < 0 ? -1.0 : x; }
static inline double gx_clamp(double x, double a, double b) { return x < a ? a : x > b ? b : x; }
static inline double gx_mix(double a, double b, double t) { return a + (b - a) * t; }
static inline double gx_fract(double x) { return x - std::floor(x); }
static inline double gx_fixdenorm(double x) { return std::fabs(x) < 1e-30 ? 0.0 : x; }
static inline double gx_fixnan(double x) { return std::isfinite(x) ? x : 0.0; }
static inline double gx_peek(const GxBuf& b, double i, double c = 0)
{
  const double fi = std::floor(i), fc = std::floor(c);
  if (!b.data || fi < 0 || fi >= b.len || fc < 0 || fc >= b.ch) return 0.0;
  return b.data[(int) fc * b.len + (int) fi];
}
static inline void gx_poke(GxBuf& b, double v, double i, double c = 0)
{
  const double fi = std::floor(i), fc = std::floor(c);
  if (!b.data || fi < 0 || fi >= b.len || fc < 0 || fc >= b.ch) return;
  b.data[(int) fc * b.len + (int) fi] = v;
}
static inline double gx_dim(const GxBuf& b) { return b.data ? b.len : 0; }
static inline double gx_channels(const GxBuf& b) { return b.data ? b.ch : 0; }

static double f_sat(double v_x)
{
return (((((v_x) > ((3.0))) ? 1.0 : 0.0)) ? ((1.0)) : (((((((v_x) < ((-(3.0)))) ? 1.0 : 0.0)) ? ((-(1.0))) : ((((v_x * (((27.0) + (v_x * v_x))))) / (((27.0) + (((9.0) * v_x) * v_x)))))))));
return 0;
}

static double f_blep(double v_t, double v_dt)
{
  double v_r = 0, v_u = 0;
v_r = (0.0);
if ((((v_t) < (v_dt)) ? 1.0 : 0.0)) {
v_u = (v_t / v_dt);
v_r = (((v_u + v_u) - (v_u * v_u)) - (1.0));
} else if ((((v_t) > (((1.0) - v_dt))) ? 1.0 : 0.0)) {
v_u = (((v_t - (1.0))) / v_dt);
v_r = ((((v_u * v_u) + v_u) + v_u) + (1.0));
}
return v_r;
return 0;
}

static double f_sel8(double v_i, double v_a, double v_b, double v_c, double v_d, double v_e2, double v_f, double v_g, double v_h)
{
return (((((v_i) < ((0.5))) ? 1.0 : 0.0)) ? (v_a) : (((((((v_i) < ((1.5))) ? 1.0 : 0.0)) ? (v_b) : (((((((v_i) < ((2.5))) ? 1.0 : 0.0)) ? (v_c) : (((((((v_i) < ((3.5))) ? 1.0 : 0.0)) ? (v_d) : (((((((v_i) < ((4.5))) ? 1.0 : 0.0)) ? (v_e2) : (((((((v_i) < ((5.5))) ? 1.0 : 0.0)) ? (v_f) : (((((((v_i) < ((6.5))) ? 1.0 : 0.0)) ? (v_g) : (v_h))))))))))))))))))));
return 0;
}

static double f_softlim(double v_x)
{
  double v_a = 0;
v_a = std::fabs(v_x);
return (((((v_a) <= ((0.7))) ? 1.0 : 0.0)) ? (v_x) : ((((((((v_x) > ((0.0))) ? 1.0 : 0.0)) ? ((1.0)) : ((-(1.0))))) * (((0.7) + ((0.3) * std::tanh((((v_a - (0.7))) / (0.3)))))))));
return 0;
}

static const char* const kParamNames[110] = { "u_w1", "u_r1", "u_w2", "u_tn2", "u_fn2", "u_low2", "u_sync", "u_xmod", "u_vmix", "u_pwm", "u_pwms", "u_plfo", "u_penv", "u_pdst", "u_hpf", "u_cut", "u_res", "u_slope", "u_fenv", "u_fenvs", "u_flfo", "u_fkbd", "u_vlev", "u_vlfo", "u_e1a", "u_e1d", "u_e1s", "u_e1r", "u_e1kf", "u_e1pol", "u_e2a", "u_e2d", "u_e2s", "u_e2r", "u_e2kf", "u_lfow", "u_lfor", "u_lfod", "u_glide", "u_velf", "u_vela", "u_tr", "l_w1", "l_r1", "l_w2", "l_tn2", "l_fn2", "l_low2", "l_sync", "l_xmod", "l_vmix", "l_pwm", "l_pwms", "l_plfo", "l_penv", "l_pdst", "l_hpf", "l_cut", "l_res", "l_slope", "l_fenv", "l_fenvs", "l_flfo", "l_fkbd", "l_vlev", "l_vlfo", "l_e1a", "l_e1d", "l_e1s", "l_e1r", "l_e1kf", "l_e1pol", "l_e2a", "l_e2d", "l_e2s", "l_e2r", "l_e2kf", "l_lfow", "l_lfor", "l_lfod", "l_glide", "l_velf", "l_vela", "l_tr", "age", "tune", "bend", "bendv", "bendf", "wheel", "wvco", "wvcf", "bal", "spread", "vol", "voices", "udet", "ugain", "cho", "tempo", "dlyon", "dlydiv", "dlyfb", "dlymix", "dlytone", "dlypp", "revon", "revsize", "revdamp", "revmix" };
static const double kParamMin[110] = { 0.0, 0.0, 0.0, -12, -1, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -1, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -24, 0.0, 0.0, 0.0, -12, -1, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -1, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -24, 0.0, -1, -1, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 20.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0 };
static const double kParamMax[110] = { 3.0, 3.0, 3.0, 24.0, 1.0, 1.0, 2.0, 1.0, 1.0, 1.0, 2.0, 1.0, 1.0, 2.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 3.0, 1.0, 1.0, 1.0, 1.0, 1.0, 24.0, 3.0, 3.0, 3.0, 24.0, 1.0, 1.0, 2.0, 1.0, 1.0, 1.0, 2.0, 1.0, 1.0, 2.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 3.0, 1.0, 1.0, 1.0, 1.0, 1.0, 24.0, 1.0, 1.0, 1.0, 12.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 2.0, 8.0, 1.0, 1.0, 2.0, 999.0, 1.0, 7.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0 };

J8Gen::J8Gen()
{
  s_vs.assign((size_t) 192 * 1, 0.0); b_vs.data = s_vs.data(); b_vs.len = 192; b_vs.ch = 1;
  s_ls.assign((size_t) 16 * 1, 0.0); b_ls.data = s_ls.data(); b_ls.len = 16; b_ls.ch = 1;
  s_firl.assign((size_t) 94 * 1, 0.0); b_firl.data = s_firl.data(); b_firl.len = 94; b_firl.ch = 1;
  s_firr.assign((size_t) 94 * 1, 0.0); b_firr.data = s_firr.data(); b_firr.len = 94; b_firr.ch = 1;
  s_chb.assign((size_t) 4096 * 1, 0.0); b_chb.data = s_chb.data(); b_chb.len = 4096; b_chb.ch = 1;
  s_dyl.assign((size_t) 192000 * 1, 0.0); b_dyl.data = s_dyl.data(); b_dyl.len = 192000; b_dyl.ch = 1;
  s_dyr.assign((size_t) 192000 * 1, 0.0); b_dyr.data = s_dyr.data(); b_dyr.len = 192000; b_dyr.ch = 1;
  s_rv0.assign((size_t) 8192 * 1, 0.0); b_rv0.data = s_rv0.data(); b_rv0.len = 8192; b_rv0.ch = 1;
  s_rv1.assign((size_t) 8192 * 1, 0.0); b_rv1.data = s_rv1.data(); b_rv1.len = 8192; b_rv1.ch = 1;
  s_rv2.assign((size_t) 8192 * 1, 0.0); b_rv2.data = s_rv2.data(); b_rv2.len = 8192; b_rv2.ch = 1;
  s_rv3.assign((size_t) 8192 * 1, 0.0); b_rv3.data = s_rv3.data(); b_rv3.len = 8192; b_rv3.ch = 1;
  s_apa.assign((size_t) 2048 * 1, 0.0); b_apa.data = s_apa.data(); b_apa.len = 2048; b_apa.ch = 1;
  s_apb.assign((size_t) 2048 * 1, 0.0); b_apb.data = s_apb.data(); b_apb.len = 2048; b_apb.ch = 1;
}

void J8Gen::reset(double fs)
{
  fs_ = fs; ns_ = 2463534242u;
  g_u_w1 = 1.0;
  g_u_r1 = 1.0;
  g_u_w2 = 1.0;
  g_u_tn2 = 0.0;
  g_u_fn2 = 0.12;
  g_u_low2 = 0.0;
  g_u_sync = 0.0;
  g_u_xmod = 0.0;
  g_u_vmix = 0.5;
  g_u_pwm = 0.0;
  g_u_pwms = 1.0;
  g_u_plfo = 0.0;
  g_u_penv = 0.0;
  g_u_pdst = 1.0;
  g_u_hpf = 0.0;
  g_u_cut = 0.7;
  g_u_res = 0.0;
  g_u_slope = 0.0;
  g_u_fenv = 0.3;
  g_u_fenvs = 0.0;
  g_u_flfo = 0.0;
  g_u_fkbd = 0.5;
  g_u_vlev = 0.8;
  g_u_vlfo = 0.0;
  g_u_e1a = 0.0;
  g_u_e1d = 0.45;
  g_u_e1s = 0.4;
  g_u_e1r = 0.3;
  g_u_e1kf = 0.0;
  g_u_e1pol = 0.0;
  g_u_e2a = 0.0;
  g_u_e2d = 0.5;
  g_u_e2s = 1.0;
  g_u_e2r = 0.3;
  g_u_e2kf = 0.0;
  g_u_lfow = 0.0;
  g_u_lfor = 0.55;
  g_u_lfod = 0.0;
  g_u_glide = 0.0;
  g_u_velf = 0.0;
  g_u_vela = 0.3;
  g_u_tr = 0.0;
  g_l_w1 = 1.0;
  g_l_r1 = 1.0;
  g_l_w2 = 1.0;
  g_l_tn2 = 0.0;
  g_l_fn2 = 0.12;
  g_l_low2 = 0.0;
  g_l_sync = 0.0;
  g_l_xmod = 0.0;
  g_l_vmix = 0.5;
  g_l_pwm = 0.0;
  g_l_pwms = 1.0;
  g_l_plfo = 0.0;
  g_l_penv = 0.0;
  g_l_pdst = 1.0;
  g_l_hpf = 0.0;
  g_l_cut = 0.7;
  g_l_res = 0.0;
  g_l_slope = 0.0;
  g_l_fenv = 0.3;
  g_l_fenvs = 0.0;
  g_l_flfo = 0.0;
  g_l_fkbd = 0.5;
  g_l_vlev = 0.8;
  g_l_vlfo = 0.0;
  g_l_e1a = 0.0;
  g_l_e1d = 0.45;
  g_l_e1s = 0.4;
  g_l_e1r = 0.3;
  g_l_e1kf = 0.0;
  g_l_e1pol = 0.0;
  g_l_e2a = 0.0;
  g_l_e2d = 0.5;
  g_l_e2s = 1.0;
  g_l_e2r = 0.3;
  g_l_e2kf = 0.0;
  g_l_lfow = 0.0;
  g_l_lfor = 0.55;
  g_l_lfod = 0.0;
  g_l_glide = 0.0;
  g_l_velf = 0.0;
  g_l_vela = 0.3;
  g_l_tr = 0.0;
  g_age = 0.3;
  g_tune = 0.0;
  g_bend = 0.0;
  g_bendv = 2.0;
  g_bendf = 0.0;
  g_wheel = 0.0;
  g_wvco = 0.3;
  g_wvcf = 0.0;
  g_bal = 0.5;
  g_spread = 0.3;
  g_vol = 1.0;
  g_voices = 8.0;
  g_udet = 0.0;
  g_ugain = 1.0;
  g_cho = 0.0;
  g_tempo = 120.0;
  g_dlyon = 0.0;
  g_dlydiv = 4.0;
  g_dlyfb = 0.35;
  g_dlymix = 0.25;
  g_dlytone = 0.55;
  g_dlypp = 1.0;
  g_revon = 0.0;
  g_revsize = 0.45;
  g_revdamp = 0.5;
  g_revmix = 0.22;
  g_cwi = 0.0;
  g_cph = 0.0;
  g_dwi = 0.0;
  g_dtime = 24000.0;
  g_dlpl = 0.0;
  g_dlpr = 0.0;
  g_rwi = 0.0;
  g_awi = 0.0;
  g_rl0 = 0.0;
  g_rl1 = 0.0;
  g_rl2 = 0.0;
  g_rl3 = 0.0;
  g_alive = 0.0;
  g_scpos = 0.0;
  g_inited = 0.0;
  g_firp = 0.0;
  std::fill(s_vs.begin(), s_vs.end(), 0.0);
  std::fill(s_ls.begin(), s_ls.end(), 0.0);
  std::fill(s_firl.begin(), s_firl.end(), 0.0);
  std::fill(s_firr.begin(), s_firr.end(), 0.0);
  std::fill(s_chb.begin(), s_chb.end(), 0.0);
  std::fill(s_dyl.begin(), s_dyl.end(), 0.0);
  std::fill(s_dyr.begin(), s_dyr.end(), 0.0);
  std::fill(s_rv0.begin(), s_rv0.end(), 0.0);
  std::fill(s_rv1.begin(), s_rv1.end(), 0.0);
  std::fill(s_rv2.begin(), s_rv2.end(), 0.0);
  std::fill(s_rv3.begin(), s_rv3.end(), 0.0);
  std::fill(s_apa.begin(), s_apa.end(), 0.0);
  std::fill(s_apb.begin(), s_apb.end(), 0.0);
}

const char* J8Gen::paramName(int i) { return i >= 0 && i < kNumParams ? kParamNames[i] : nullptr; }
int J8Gen::paramIndex(const char* name) const { for (int i = 0; i < kNumParams; i++) if (!std::strcmp(name, kParamNames[i])) return i; return -1; }
void J8Gen::setIndex(int i, double v)
{
  if (i < 0 || i >= kNumParams) return;
  v = v < kParamMin[i] ? kParamMin[i] : v > kParamMax[i] ? kParamMax[i] : v;   // Math.min(max, Math.max(min, v))
  switch (i) { case 0: g_u_w1 = v; break; case 1: g_u_r1 = v; break; case 2: g_u_w2 = v; break; case 3: g_u_tn2 = v; break; case 4: g_u_fn2 = v; break; case 5: g_u_low2 = v; break; case 6: g_u_sync = v; break; case 7: g_u_xmod = v; break; case 8: g_u_vmix = v; break; case 9: g_u_pwm = v; break; case 10: g_u_pwms = v; break; case 11: g_u_plfo = v; break; case 12: g_u_penv = v; break; case 13: g_u_pdst = v; break; case 14: g_u_hpf = v; break; case 15: g_u_cut = v; break; case 16: g_u_res = v; break; case 17: g_u_slope = v; break; case 18: g_u_fenv = v; break; case 19: g_u_fenvs = v; break; case 20: g_u_flfo = v; break; case 21: g_u_fkbd = v; break; case 22: g_u_vlev = v; break; case 23: g_u_vlfo = v; break; case 24: g_u_e1a = v; break; case 25: g_u_e1d = v; break; case 26: g_u_e1s = v; break; case 27: g_u_e1r = v; break; case 28: g_u_e1kf = v; break; case 29: g_u_e1pol = v; break; case 30: g_u_e2a = v; break; case 31: g_u_e2d = v; break; case 32: g_u_e2s = v; break; case 33: g_u_e2r = v; break; case 34: g_u_e2kf = v; break; case 35: g_u_lfow = v; break; case 36: g_u_lfor = v; break; case 37: g_u_lfod = v; break; case 38: g_u_glide = v; break; case 39: g_u_velf = v; break; case 40: g_u_vela = v; break; case 41: g_u_tr = v; break; case 42: g_l_w1 = v; break; case 43: g_l_r1 = v; break; case 44: g_l_w2 = v; break; case 45: g_l_tn2 = v; break; case 46: g_l_fn2 = v; break; case 47: g_l_low2 = v; break; case 48: g_l_sync = v; break; case 49: g_l_xmod = v; break; case 50: g_l_vmix = v; break; case 51: g_l_pwm = v; break; case 52: g_l_pwms = v; break; case 53: g_l_plfo = v; break; case 54: g_l_penv = v; break; case 55: g_l_pdst = v; break; case 56: g_l_hpf = v; break; case 57: g_l_cut = v; break; case 58: g_l_res = v; break; case 59: g_l_slope = v; break; case 60: g_l_fenv = v; break; case 61: g_l_fenvs = v; break; case 62: g_l_flfo = v; break; case 63: g_l_fkbd = v; break; case 64: g_l_vlev = v; break; case 65: g_l_vlfo = v; break; case 66: g_l_e1a = v; break; case 67: g_l_e1d = v; break; case 68: g_l_e1s = v; break; case 69: g_l_e1r = v; break; case 70: g_l_e1kf = v; break; case 71: g_l_e1pol = v; break; case 72: g_l_e2a = v; break; case 73: g_l_e2d = v; break; case 74: g_l_e2s = v; break; case 75: g_l_e2r = v; break; case 76: g_l_e2kf = v; break; case 77: g_l_lfow = v; break; case 78: g_l_lfor = v; break; case 79: g_l_lfod = v; break; case 80: g_l_glide = v; break; case 81: g_l_velf = v; break; case 82: g_l_vela = v; break; case 83: g_l_tr = v; break; case 84: g_age = v; break; case 85: g_tune = v; break; case 86: g_bend = v; break; case 87: g_bendv = v; break; case 88: g_bendf = v; break; case 89: g_wheel = v; break; case 90: g_wvco = v; break; case 91: g_wvcf = v; break; case 92: g_bal = v; break; case 93: g_spread = v; break; case 94: g_vol = v; break; case 95: g_voices = v; break; case 96: g_udet = v; break; case 97: g_ugain = v; break; case 98: g_cho = v; break; case 99: g_tempo = v; break; case 100: g_dlyon = v; break; case 101: g_dlydiv = v; break; case 102: g_dlyfb = v; break; case 103: g_dlymix = v; break; case 104: g_dlytone = v; break; case 105: g_dlypp = v; break; case 106: g_revon = v; break; case 107: g_revsize = v; break; case 108: g_revdamp = v; break; case 109: g_revmix = v; break; default: break; }
}
double J8Gen::getIndex(int i) const { switch (i) { case 0: return g_u_w1; case 1: return g_u_r1; case 2: return g_u_w2; case 3: return g_u_tn2; case 4: return g_u_fn2; case 5: return g_u_low2; case 6: return g_u_sync; case 7: return g_u_xmod; case 8: return g_u_vmix; case 9: return g_u_pwm; case 10: return g_u_pwms; case 11: return g_u_plfo; case 12: return g_u_penv; case 13: return g_u_pdst; case 14: return g_u_hpf; case 15: return g_u_cut; case 16: return g_u_res; case 17: return g_u_slope; case 18: return g_u_fenv; case 19: return g_u_fenvs; case 20: return g_u_flfo; case 21: return g_u_fkbd; case 22: return g_u_vlev; case 23: return g_u_vlfo; case 24: return g_u_e1a; case 25: return g_u_e1d; case 26: return g_u_e1s; case 27: return g_u_e1r; case 28: return g_u_e1kf; case 29: return g_u_e1pol; case 30: return g_u_e2a; case 31: return g_u_e2d; case 32: return g_u_e2s; case 33: return g_u_e2r; case 34: return g_u_e2kf; case 35: return g_u_lfow; case 36: return g_u_lfor; case 37: return g_u_lfod; case 38: return g_u_glide; case 39: return g_u_velf; case 40: return g_u_vela; case 41: return g_u_tr; case 42: return g_l_w1; case 43: return g_l_r1; case 44: return g_l_w2; case 45: return g_l_tn2; case 46: return g_l_fn2; case 47: return g_l_low2; case 48: return g_l_sync; case 49: return g_l_xmod; case 50: return g_l_vmix; case 51: return g_l_pwm; case 52: return g_l_pwms; case 53: return g_l_plfo; case 54: return g_l_penv; case 55: return g_l_pdst; case 56: return g_l_hpf; case 57: return g_l_cut; case 58: return g_l_res; case 59: return g_l_slope; case 60: return g_l_fenv; case 61: return g_l_fenvs; case 62: return g_l_flfo; case 63: return g_l_fkbd; case 64: return g_l_vlev; case 65: return g_l_vlfo; case 66: return g_l_e1a; case 67: return g_l_e1d; case 68: return g_l_e1s; case 69: return g_l_e1r; case 70: return g_l_e1kf; case 71: return g_l_e1pol; case 72: return g_l_e2a; case 73: return g_l_e2d; case 74: return g_l_e2s; case 75: return g_l_e2r; case 76: return g_l_e2kf; case 77: return g_l_lfow; case 78: return g_l_lfor; case 79: return g_l_lfod; case 80: return g_l_glide; case 81: return g_l_velf; case 82: return g_l_vela; case 83: return g_l_tr; case 84: return g_age; case 85: return g_tune; case 86: return g_bend; case 87: return g_bendv; case 88: return g_bendf; case 89: return g_wheel; case 90: return g_wvco; case 91: return g_wvcf; case 92: return g_bal; case 93: return g_spread; case 94: return g_vol; case 95: return g_voices; case 96: return g_udet; case 97: return g_ugain; case 98: return g_cho; case 99: return g_tempo; case 100: return g_dlyon; case 101: return g_dlydiv; case 102: return g_dlyfb; case 103: return g_dlymix; case 104: return g_dlytone; case 105: return g_dlypp; case 106: return g_revon; case 107: return g_revsize; case 108: return g_revdamp; case 109: return g_revmix; default: return 0; } }
bool J8Gen::set(const char* name, double v) { const int i = paramIndex(name); if (i < 0) return false; setIndex(i, v); return true; }
bool J8Gen::bind(const char* name, double* data, int len, int ch)
{
  if (!std::strcmp(name, "meter")) { b_meter.data = data; b_meter.len = len; b_meter.ch = ch; return true; }
  if (!std::strcmp(name, "vtab")) { b_vtab.data = data; b_vtab.len = len; b_vtab.ch = ch; return true; }
  return false;
}
GxBuf* J8Gen::data(const char* name)
{
  if (!std::strcmp(name, "vs")) return &b_vs;
  if (!std::strcmp(name, "ls")) return &b_ls;
  if (!std::strcmp(name, "firl")) return &b_firl;
  if (!std::strcmp(name, "firr")) return &b_firr;
  if (!std::strcmp(name, "chb")) return &b_chb;
  if (!std::strcmp(name, "dyl")) return &b_dyl;
  if (!std::strcmp(name, "dyr")) return &b_dyr;
  if (!std::strcmp(name, "rv0")) return &b_rv0;
  if (!std::strcmp(name, "rv1")) return &b_rv1;
  if (!std::strcmp(name, "rv2")) return &b_rv2;
  if (!std::strcmp(name, "rv3")) return &b_rv3;
  if (!std::strcmp(name, "apa")) return &b_apa;
  if (!std::strcmp(name, "apb")) return &b_apb;
  return nullptr;
}

void J8Gen::tick(const double* in_, double* out_)
{
  for (int k = 0; k < kNumOut; k++) out_[k] = 0;
  double v_fs = 0, v_fos = 0, v_q = 0, v_nv = 0, v_ly = 0, v_lb = 0, v_lrt = 0, v_lwv = 0, v_ldl = 0, v_lp0 = 0, v_ltm = 0, v_lrn = 0, v_lng = 0, v_lnp = 0, v_lp = 0, v_ldsec = 0, v_lgn = 0, v_lsh = 0, v_lfou = 0, v_lfol = 0, v_lraw_u = 0, v_lraw_l = 0, v_ml0 = 0, v_mr0 = 0, v_ml1 = 0, v_mr1 = 0, v_gcu = 0, v_gcl = 0, v_nact = 0, v_k = 0, v_vb = 0, v_tb = 0, v_vnote = 0, v_vvel = 0, v_vgate = 0, v_vtrig = 0, v_vlay = 0, v_ltr0 = 0, v_gon0 = 0, v_e2s0 = 0, v_e2v0 = 0, v_lay0 = 0, v_lay = 0, v_gl0 = 0, v_gon1 = 0, v_e2s1 = 0, v_e2v1 = 0, v_fcm = 0, v_w1 = 0, v_r1 = 0, v_w2 = 0, v_tn2 = 0, v_fn2 = 0, v_low2 = 0, v_sync = 0, v_xmod = 0, v_vmix = 0, v_pwm = 0, v_pwms = 0, v_plfo = 0, v_penv = 0, v_pdst = 0, v_hpf = 0, v_cut = 0, v_res = 0, v_slope = 0, v_fenv = 0, v_fenvs = 0, v_flfo = 0, v_fkbd = 0, v_vlev = 0, v_vlfo = 0, v_e1a = 0, v_e1d = 0, v_e1s = 0, v_e1r = 0, v_e1kf = 0, v_e1pol = 0, v_e2a = 0, v_e2d = 0, v_e2s = 0, v_e2r = 0, v_e2kf = 0, v_lfow = 0, v_lfor = 0, v_lfod = 0, v_glide = 0, v_velf = 0, v_vela = 0, v_tr = 0, v_lfo = 0, v_lraw = 0, v_cd1 = 0, v_cd2 = 0, v_cdp = 0, v_cdc = 0, v_cde = 0, v_cpn = 0, v_cun = 0, v_vtg = 0, v_vpit = 0, v_vvl = 0, v_xg = 0, v_dr0 = 0, v_env1 = 0, v_env2 = 0, v_es0_1 = 0, v_ev0_1 = 0, v_tsc_1 = 0, v_xa_1 = 0, v_xd_1 = 0, v_xr_1 = 0, v_es0_2 = 0, v_ev0_2 = 0, v_tsc_2 = 0, v_xa_2 = 0, v_xd_2 = 0, v_xr_2 = 0, v_e1x = 0, v_pmod = 0, v_pm1 = 0, v_pm2 = 0, v_pbase = 0, v_fq1 = 0, v_fq2 = 0, v_pwq = 0, v_pwv = 0, v_fenvv = 0, v_fco = 0, v_fc = 0, v_gg = 0, v_gG = 0, v_gB = 0, v_kk = 0, v_ch = 0, v_amp = 0, v_pnv = 0, v_gl = 0, v_gr = 0, v_g1 = 0, v_g2 = 0, v_sy = 0, v_xm = 0, v_wa = 0, v_wb = 0, v_p1 = 0, v_p2 = 0, v_hp0 = 0, v_s0 = 0, v_s1 = 0, v_s2 = 0, v_s3 = 0, v_v2l = 0, v_dt2 = 0, v_ya = 0, v_yb = 0, v_os = 0, v_dt1 = 0, v_wr1 = 0, v_wr2 = 0, v_v1 = 0, v_wd = 0, v_q1 = 0, v_v2 = 0, v_q2 = 0, v_xin = 0, v_sg = 0, v_uu = 0, v_fv = 0, v_y1 = 0, v_y2 = 0, v_y3 = 0, v_y4 = 0, v_yo = 0, v_mb = 0, v_pa = 0, v_start = 0, v_sql = 0, v_sqr = 0, v_x_cwi = 0, v_x_cph = 0, v_x_dwi = 0, v_x_dtime = 0, v_x_dlpl = 0, v_x_dlpr = 0, v_x_rwi = 0, v_x_awi = 0, v_x_rl0 = 0, v_x_rl1 = 0, v_x_rl2 = 0, v_x_rl3 = 0, v_fxl = 0, v_fxr = 0, v_cw = 0, v_crt = 0, v_cdp2 = 0, v_cp = 0, v_cdep = 0, v_cbase = 0, v_crl = 0, v_ci0 = 0, v_cf0 = 0, v_cwl = 0, v_crr = 0, v_ci1 = 0, v_cf1 = 0, v_cwr = 0, v_dbeats = 0, v_dtgt = 0, v_dtm2 = 0, v_dw = 0, v_drd = 0, v_di0 = 0, v_df0 = 0, v_di1 = 0, v_dol2 = 0, v_dor2 = 0, v_dtc = 0, v_dfb = 0, v_din = 0, v_wdl = 0, v_wdr = 0, v_rsc = 0, v_rin = 0, v_aw = 0, v_la = 0, v_va = 0, v_yra = 0, v_lbb = 0, v_vb2 = 0, v_yrb = 0, v_rw = 0, v_n0 = 0, v_n1 = 0, v_n2 = 0, v_n3 = 0, v_q0 = 0, v_qq1 = 0, v_qq2 = 0, v_q3 = 0, v_rdc = 0, v_rtime = 0, v_g0 = 0, v_gr1 = 0, v_gr2 = 0, v_g3 = 0, v_hs = 0, v_rdry = 0, v_p_sc = 0;
if ((((g_alive) < ((0.5))) ? 1.0 : 0.0)) {
v_fs = fs_;
v_fos = (v_fs * (2.0));
if ((((g_inited) < ((0.5))) ? 1.0 : 0.0)) {
for (v_q = (0.0); (((v_q) < ((8.0))) ? 1.0 : 0.0); v_q += (1.0)) {
gx_poke(b_vs, (4.0), ((v_q * (24.0)) + (7.0)), (0.0));
gx_poke(b_vs, (4.0), ((v_q * (24.0)) + (9.0)), (0.0));
}
g_inited = (1.0);
}
v_nv = gx_clamp(std::floor((g_voices + (0.5))), (1.0), (8.0));
for (v_ly = (0.0); (((v_ly) < ((2.0))) ? 1.0 : 0.0); v_ly += (1.0)) {
v_lb = (v_ly * (8.0));
v_lrt = (((((v_ly) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_lfor) : (g_u_lfor));
v_lwv = (((((v_ly) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_lfow) : (g_u_lfow));
v_ldl = (((((v_ly) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_lfod) : (g_u_lfod));
v_lp0 = gx_peek(b_ls, v_lb, (0.0));
v_ltm = gx_peek(b_ls, (v_lb + (1.0)), (0.0));
v_lrn = gx_peek(b_ls, (v_lb + (2.0)), (0.0));
v_lng = gx_peek(b_ls, (v_lb + (3.0)), (0.0));
v_lnp = gx_peek(b_ls, (v_lb + (5.0)), (0.0));
v_lp = (v_lp0 + (((0.05) * std::pow((600.0), v_lrt)) / v_fs));
if ((((v_lp) >= ((1.0))) ? 1.0 : 0.0)) {
v_lp = (v_lp - (1.0));
v_lrn = noise_();
}
if (((((((v_lng) > ((0.5))) ? 1.0 : 0.0)) && ((((v_lnp) < ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_ltm = (0.0);
}
v_ltm = gx_min((v_ltm + ((1.0) / v_fs)), (100.0));
v_ldsec = (((5.0) * v_ldl) * v_ldl);
v_lgn = (((((v_ldsec) <= ((0.001))) ? 1.0 : 0.0)) ? ((1.0)) : (gx_clamp(((((v_ltm / v_ldsec) - (0.5))) * (2.0)), (0.0), (1.0))));
v_lsh = (((((v_lwv) < ((0.5))) ? 1.0 : 0.0)) ? (std::sin(((2.0 * 3.141592653589793) * v_lp))) : (((((((v_lwv) < ((1.5))) ? 1.0 : 0.0)) ? (((1.0) - ((2.0) * v_lp))) : (((((((v_lwv) < ((2.5))) ? 1.0 : 0.0)) ? (((((((v_lp) < ((0.5))) ? 1.0 : 0.0)) ? ((1.0)) : ((-(1.0)))))) : (v_lrn))))))));
gx_poke(b_ls, v_lp, v_lb, (0.0));
gx_poke(b_ls, v_ltm, (v_lb + (1.0)), (0.0));
gx_poke(b_ls, v_lrn, (v_lb + (2.0)), (0.0));
gx_poke(b_ls, (v_lsh * v_lgn), (v_lb + (4.0)), (0.0));
gx_poke(b_ls, v_lng, (v_lb + (5.0)), (0.0));
gx_poke(b_ls, v_lsh, (v_lb + (6.0)), (0.0));
}
v_lfou = gx_peek(b_ls, (4.0), (0.0));
v_lfol = gx_peek(b_ls, (12.0), (0.0));
v_lraw_u = gx_peek(b_ls, (6.0), (0.0));
v_lraw_l = gx_peek(b_ls, (14.0), (0.0));
v_ml0 = (0.0);
v_mr0 = (0.0);
v_ml1 = (0.0);
v_mr1 = (0.0);
v_gcu = (0.0);
v_gcl = (0.0);
v_nact = (0.0);
for (v_k = (0.0); (((v_k) < ((8.0))) ? 1.0 : 0.0); v_k += (1.0)) {
v_vb = (v_k * (24.0));
v_tb = (v_k * (5.0));
v_vnote = gx_peek(b_vtab, v_tb, (0.0));
v_vvel = gx_peek(b_vtab, (v_tb + (1.0)), (0.0));
v_vgate = gx_peek(b_vtab, (v_tb + (2.0)), (0.0));
v_vtrig = gx_peek(b_vtab, (v_tb + (3.0)), (0.0));
v_vlay = gx_peek(b_vtab, (v_tb + (4.0)), (0.0));
v_ltr0 = gx_peek(b_vs, (v_vb + (5.0)), (0.0));
v_gon0 = gx_peek(b_vs, (v_vb + (4.0)), (0.0));
v_e2s0 = gx_peek(b_vs, (v_vb + (9.0)), (0.0));
v_e2v0 = gx_peek(b_vs, (v_vb + (8.0)), (0.0));
v_lay0 = gx_peek(b_vs, (v_vb + (18.0)), (0.0));
v_lay = v_lay0;
if ((((v_k) < (v_nv)) ? 1.0 : 0.0)) {
if ((((v_vtrig) != (v_ltr0)) ? 1.0 : 0.0)) {
v_lay = (((((v_vlay) > ((0.5))) ? 1.0 : 0.0)) ? ((1.0)) : ((0.0)));
v_gl0 = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_glide) : (g_u_glide));
gx_poke(b_vs, v_vtrig, (v_vb + (5.0)), (0.0));
gx_poke(b_vs, v_vvel, (v_vb + (3.0)), (0.0));
gx_poke(b_vs, (1.0), (v_vb + (4.0)), (0.0));
gx_poke(b_vs, v_lay, (v_vb + (18.0)), (0.0));
gx_poke(b_vs, v_vnote, (v_vb + (17.0)), (0.0));
if (((((((v_gl0) <= ((0.0))) ? 1.0 : 0.0)) || (((((((((((v_e2s0) > ((3.5))) ? 1.0 : 0.0)) && ((((v_e2v0) <= ((0.0))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) && ((((v_gl0) <= ((0.0))) ? 1.0 : 0.0))) ? 1.0 : 0.0)))) ? 1.0 : 0.0)) {
gx_poke(b_vs, v_vnote, (v_vb + (2.0)), (0.0));
}
gx_poke(b_vs, (0.0), (v_vb + (7.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (9.0)), (0.0));
} else if (((((((v_vgate) < ((0.5))) ? 1.0 : 0.0)) && ((((v_gon0) > ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
gx_poke(b_vs, (0.0), (v_vb + (4.0)), (0.0));
gx_poke(b_vs, (3.0), (v_vb + (7.0)), (0.0));
gx_poke(b_vs, (3.0), (v_vb + (9.0)), (0.0));
} else if (((((((v_vgate) > ((0.5))) ? 1.0 : 0.0)) && ((((v_gon0) > ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
gx_poke(b_vs, v_vnote, (v_vb + (17.0)), (0.0));
}
}
v_gon1 = gx_peek(b_vs, (v_vb + (4.0)), (0.0));
v_e2s1 = gx_peek(b_vs, (v_vb + (9.0)), (0.0));
v_e2v1 = gx_peek(b_vs, (v_vb + (8.0)), (0.0));
if ((((v_gon1) > ((0.5))) ? 1.0 : 0.0)) {
if ((((v_lay) > ((0.5))) ? 1.0 : 0.0)) {
v_gcl = (v_gcl + (1.0));
} else {
v_gcu = (v_gcu + (1.0));
}
}
v_fcm = (0.0);
if (((((((v_e2s1) < ((3.5))) ? 1.0 : 0.0)) || ((((v_e2v1) > ((0.0))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_nact = (v_nact + (1.0));
v_w1 = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_w1) : (g_u_w1));
v_r1 = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_r1) : (g_u_r1));
v_w2 = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_w2) : (g_u_w2));
v_tn2 = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_tn2) : (g_u_tn2));
v_fn2 = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_fn2) : (g_u_fn2));
v_low2 = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_low2) : (g_u_low2));
v_sync = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_sync) : (g_u_sync));
v_xmod = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_xmod) : (g_u_xmod));
v_vmix = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_vmix) : (g_u_vmix));
v_pwm = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_pwm) : (g_u_pwm));
v_pwms = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_pwms) : (g_u_pwms));
v_plfo = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_plfo) : (g_u_plfo));
v_penv = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_penv) : (g_u_penv));
v_pdst = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_pdst) : (g_u_pdst));
v_hpf = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_hpf) : (g_u_hpf));
v_cut = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_cut) : (g_u_cut));
v_res = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_res) : (g_u_res));
v_slope = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_slope) : (g_u_slope));
v_fenv = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_fenv) : (g_u_fenv));
v_fenvs = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_fenvs) : (g_u_fenvs));
v_flfo = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_flfo) : (g_u_flfo));
v_fkbd = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_fkbd) : (g_u_fkbd));
v_vlev = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_vlev) : (g_u_vlev));
v_vlfo = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_vlfo) : (g_u_vlfo));
v_e1a = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_e1a) : (g_u_e1a));
v_e1d = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_e1d) : (g_u_e1d));
v_e1s = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_e1s) : (g_u_e1s));
v_e1r = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_e1r) : (g_u_e1r));
v_e1kf = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_e1kf) : (g_u_e1kf));
v_e1pol = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_e1pol) : (g_u_e1pol));
v_e2a = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_e2a) : (g_u_e2a));
v_e2d = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_e2d) : (g_u_e2d));
v_e2s = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_e2s) : (g_u_e2s));
v_e2r = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_e2r) : (g_u_e2r));
v_e2kf = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_e2kf) : (g_u_e2kf));
v_lfow = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_lfow) : (g_u_lfow));
v_lfor = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_lfor) : (g_u_lfor));
v_lfod = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_lfod) : (g_u_lfod));
v_glide = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_glide) : (g_u_glide));
v_velf = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_velf) : (g_u_velf));
v_vela = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_vela) : (g_u_vela));
v_tr = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (g_l_tr) : (g_u_tr));
v_lfo = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (v_lfol) : (v_lfou));
v_lraw = (((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (v_lraw_l) : (v_lraw_u));
v_cd1 = f_sel8(v_k, (-(3.1)), (4.4), (1.2), (-(5.6)), (2.7), (-(1.4)), (5.9), (-(4.2)));
v_cd2 = f_sel8(v_k, (2.6), (-(3.9)), (5.1), (1.7), (-(4.8)), (3.3), (-(1.1)), (-(2.4)));
v_cdp = f_sel8(v_k, (0.012), (-(0.02)), (0.027), (-(0.008)), (-(0.031)), (0.018), (0.004), (-(0.015)));
v_cdc = f_sel8(v_k, (0.07), (-(0.11)), (0.03), (0.13), (-(0.05)), (-(0.09)), (0.1), (-(0.02)));
v_cde = f_sel8(v_k, (0.06), (-(0.04)), (-(0.08)), (0.03), (0.09), (-(0.06)), (0.02), (-(0.02)));
v_cpn = f_sel8(v_k, (-(0.55)), (0.55), (-(0.2)), (0.2), (-(0.9)), (0.9), (-(0.05)), (0.05));
v_cun = f_sel8(v_k, (-(1.0)), (1.0), (-(0.55)), (0.55), (-(0.25)), (0.25), (-(0.8)), (0.8));
v_vtg = gx_peek(b_vs, (v_vb + (17.0)), (0.0));
v_vpit = gx_peek(b_vs, (v_vb + (2.0)), (0.0));
v_vvl = gx_peek(b_vs, (v_vb + (3.0)), (0.0));
v_xg = ((1.0) / (((((0.003) + (((1.2) * v_glide) * v_glide))) * v_fs)));
v_vpit = (((((v_glide) <= ((0.0))) ? 1.0 : 0.0)) ? (v_vtg) : ((v_vpit + ((((v_vtg - v_vpit)) * v_xg) / (((1.0) + v_xg))))));
gx_poke(b_vs, v_vpit, (v_vb + (2.0)), (0.0));
v_dr0 = gx_peek(b_vs, (v_vb + (15.0)), (0.0));
v_dr0 = ((v_dr0 + (noise_() * std::sqrt(((2.0) / (((3.0) * v_fs)))))) - (v_dr0 / (((3.0) * v_fs))));
gx_poke(b_vs, v_dr0, (v_vb + (15.0)), (0.0));
v_env1 = (0.0);
v_env2 = (0.0);
v_es0_1 = gx_peek(b_vs, (v_vb + (7.0)), (0.0));
v_ev0_1 = gx_peek(b_vs, (v_vb + (6.0)), (0.0));
v_tsc_1 = (((((((v_e1kf) > ((0.5))) ? 1.0 : 0.0)) ? (std::pow((2.0), ((((60.0) - v_vpit)) / (30.0)))) : ((1.0)))) * (((1.0) + (g_age * v_cde))));
if ((((v_es0_1) < ((0.5))) ? 1.0 : 0.0)) {
v_xa_1 = ((1.0) / ((((((0.62) * (0.001)) * std::pow((5000.0), v_e1a)) * v_tsc_1) * v_fs)));
v_ev0_1 = (v_ev0_1 + (((((1.25) - v_ev0_1)) * v_xa_1) / (((1.0) + v_xa_1))));
if ((((v_ev0_1) >= ((1.0))) ? 1.0 : 0.0)) {
v_ev0_1 = (1.0);
v_es0_1 = (1.0);
}
} else if ((((v_es0_1) < ((2.5))) ? 1.0 : 0.0)) {
v_xd_1 = ((1.0) / ((((((0.145) * (0.002)) * std::pow((7500.0), v_e1d)) * v_tsc_1) * v_fs)));
v_ev0_1 = (v_ev0_1 + ((((v_e1s - v_ev0_1)) * v_xd_1) / (((1.0) + v_xd_1))));
} else if ((((v_es0_1) < ((3.5))) ? 1.0 : 0.0)) {
v_xr_1 = ((1.0) / ((((((0.145) * (0.002)) * std::pow((7500.0), v_e1r)) * v_tsc_1) * v_fs)));
v_ev0_1 = (v_ev0_1 - ((v_ev0_1 * v_xr_1) / (((1.0) + v_xr_1))));
if ((((v_ev0_1) < ((0.00002))) ? 1.0 : 0.0)) {
v_ev0_1 = (0.0);
v_es0_1 = (4.0);
}
}
gx_poke(b_vs, v_es0_1, (v_vb + (7.0)), (0.0));
gx_poke(b_vs, v_ev0_1, (v_vb + (6.0)), (0.0));
v_env1 = v_ev0_1;
v_es0_2 = gx_peek(b_vs, (v_vb + (9.0)), (0.0));
v_ev0_2 = gx_peek(b_vs, (v_vb + (8.0)), (0.0));
v_tsc_2 = (((((((v_e2kf) > ((0.5))) ? 1.0 : 0.0)) ? (std::pow((2.0), ((((60.0) - v_vpit)) / (30.0)))) : ((1.0)))) * (((1.0) + (g_age * v_cde))));
if ((((v_es0_2) < ((0.5))) ? 1.0 : 0.0)) {
v_xa_2 = ((1.0) / ((((((0.62) * (0.001)) * std::pow((5000.0), v_e2a)) * v_tsc_2) * v_fs)));
v_ev0_2 = (v_ev0_2 + (((((1.25) - v_ev0_2)) * v_xa_2) / (((1.0) + v_xa_2))));
if ((((v_ev0_2) >= ((1.0))) ? 1.0 : 0.0)) {
v_ev0_2 = (1.0);
v_es0_2 = (1.0);
}
} else if ((((v_es0_2) < ((2.5))) ? 1.0 : 0.0)) {
v_xd_2 = ((1.0) / ((((((0.145) * (0.002)) * std::pow((7500.0), v_e2d)) * v_tsc_2) * v_fs)));
v_ev0_2 = (v_ev0_2 + ((((v_e2s - v_ev0_2)) * v_xd_2) / (((1.0) + v_xd_2))));
} else if ((((v_es0_2) < ((3.5))) ? 1.0 : 0.0)) {
v_xr_2 = ((1.0) / ((((((0.145) * (0.002)) * std::pow((7500.0), v_e2r)) * v_tsc_2) * v_fs)));
v_ev0_2 = (v_ev0_2 - ((v_ev0_2 * v_xr_2) / (((1.0) + v_xr_2))));
if ((((v_ev0_2) < ((0.00002))) ? 1.0 : 0.0)) {
v_ev0_2 = (0.0);
v_es0_2 = (4.0);
}
}
gx_poke(b_vs, v_es0_2, (v_vb + (9.0)), (0.0));
gx_poke(b_vs, v_ev0_2, (v_vb + (8.0)), (0.0));
v_env2 = v_ev0_2;
v_e1x = (((((v_e1pol) > ((0.5))) ? 1.0 : 0.0)) ? (((1.0) - v_env1)) : (v_env1));
v_pmod = ((((((v_plfo * v_plfo) * (12.0)) + ((g_wheel * g_wvco) * (2.0)))) * v_lfo) + ((v_penv * (24.0)) * v_env1));
v_pm1 = (((((v_pdst) > ((0.5))) ? 1.0 : 0.0)) ? (v_pmod) : ((0.0)));
v_pm2 = (((((v_pdst) < ((1.5))) ? 1.0 : 0.0)) ? (v_pmod) : ((0.0)));
v_pbase = (((((v_vpit + v_tr) + g_tune) + (g_bend * g_bendv)) + ((g_age * v_dr0) * (0.035))) + (((g_udet * g_udet) * (0.5)) * v_cun));
v_fq1 = ((440.0) * std::pow((2.0), ((((((v_pbase + (((std::floor((v_r1 + (0.5))) - (1.0))) * (12.0))) + v_pm1) + ((g_age * v_cd1) / (100.0))) - (69.0))) / (12.0))));
v_fq2 = (((((v_low2) > ((0.5))) ? 1.0 : 0.0)) ? ((((0.5) * std::pow((2.0), (((v_tn2 + (12.0))) / (4.5)))) * std::pow((2.0), (v_pm2 / (12.0))))) : (((440.0) * std::pow((2.0), (((((((v_pbase + v_tn2) + (v_fn2 * (0.5))) + v_pm2) + ((g_age * v_cd2) / (100.0))) - (69.0))) / (12.0))))));
v_fq1 = gx_min(v_fq1, ((0.45) * v_fs));
v_fq2 = gx_min(v_fq2, ((0.45) * v_fs));
v_pwq = (((((v_pwms) < ((0.5))) ? 1.0 : 0.0)) ? ((v_pwm * v_env1)) : (((((((v_pwms) < ((1.5))) ? 1.0 : 0.0)) ? (v_pwm) : ((v_pwm * (((0.5) + ((0.5) * v_lraw)))))))));
v_pwv = gx_clamp((((0.5) - ((0.46) * v_pwq)) + (g_age * v_cdp)), (0.03), (0.97));
v_fenvv = (((((v_fenvs) > ((0.5))) ? 1.0 : 0.0)) ? (v_env2) : (v_e1x));
v_fco = (((((((v_cut * (10.3)) + ((v_fenv * (9.0)) * v_fenvv)) + ((((v_flfo * (4.0)) + ((g_wheel * g_wvcf) * (3.0)))) * v_lfo)) + ((v_fkbd * ((v_vpit - (60.0)))) / (12.0))) + ((v_velf * (4.0)) * ((v_vvl - (0.5))))) + ((g_bend * g_bendf) * (3.0))) + (g_age * v_cdc));
v_fc = gx_min(((16.0) * std::pow((2.0), gx_clamp(v_fco, (0.0), (11.0)))), ((0.44) * v_fos));
v_gg = std::tan(((3.141592653589793 * v_fc) / v_fos));
v_gG = (v_gg / (((1.0) + v_gg)));
v_gB = ((1.0) - v_gG);
v_kk = (((3.62) * v_res) * (((1.08) - ((0.08) * gx_min((1.0), (v_fc / (16000.0)))))));
v_ch = ((1.0) - std::exp(((((0.0) - ((2.0 * 3.141592653589793) * (((8.0) + ((((2400.0) * v_hpf) * v_hpf) * v_hpf)))))) / v_fos)));
v_amp = (((((v_env2 * v_vlev) * ((((1.0) - v_vela) + ((v_vela * v_vvl) * (1.25))))) * (((1.0) - (v_vlfo * (((0.5) - ((0.5) * v_lfo))))))) * ((((((v_lay) > ((0.5))) ? 1.0 : 0.0)) ? (gx_min((1.0), ((2.0) * g_bal))) : (gx_min((1.0), ((2.0) - ((2.0) * g_bal))))))) * g_ugain);
v_pnv = gx_clamp((g_spread * v_cpn), (-(1.0)), (1.0));
v_gl = (v_amp * std::sqrt(((0.5) * (((1.0) - v_pnv)))));
v_gr = (v_amp * std::sqrt(((0.5) * (((1.0) + v_pnv)))));
v_g1 = gx_min((1.0), ((2.0) - ((2.0) * v_vmix)));
v_g2 = gx_min((1.0), ((2.0) * v_vmix));
v_sy = std::floor((v_sync + (0.5)));
v_xm = ((v_xmod * v_xmod) * (5.0));
v_wa = std::floor((v_w1 + (0.5)));
v_wb = std::floor((v_w2 + (0.5)));
v_p1 = gx_peek(b_vs, (v_vb + (0.0)), (0.0));
v_p2 = gx_peek(b_vs, (v_vb + (1.0)), (0.0));
v_hp0 = gx_peek(b_vs, (v_vb + (10.0)), (0.0));
v_s0 = gx_peek(b_vs, (v_vb + (11.0)), (0.0));
v_s1 = gx_peek(b_vs, (v_vb + (12.0)), (0.0));
v_s2 = gx_peek(b_vs, (v_vb + (13.0)), (0.0));
v_s3 = gx_peek(b_vs, (v_vb + (14.0)), (0.0));
v_v2l = gx_peek(b_vs, (v_vb + (16.0)), (0.0));
v_dt2 = (v_fq2 / v_fos);
v_ya = (0.0);
v_yb = (0.0);
for (v_os = (0.0); (((v_os) < ((2.0))) ? 1.0 : 0.0); v_os += (1.0)) {
v_dt1 = gx_clamp(((v_fq1 * (((1.0) + (v_xm * v_v2l)))) / v_fos), (0.0), (0.45));
v_p1 = (v_p1 + v_dt1);
v_p2 = (v_p2 + v_dt2);
v_wr1 = (0.0);
v_wr2 = (0.0);
if ((((v_p1) >= ((1.0))) ? 1.0 : 0.0)) {
v_p1 = (v_p1 - (1.0));
v_wr1 = (1.0);
}
if ((((v_p2) >= ((1.0))) ? 1.0 : 0.0)) {
v_p2 = (v_p2 - (1.0));
v_wr2 = (1.0);
}
if (((((((v_sy) == ((1.0))) ? 1.0 : 0.0)) && ((((v_wr1) > ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_p2 = (((((v_dt1) > ((0.0))) ? 1.0 : 0.0)) ? (((v_p1 / v_dt1) * v_dt2)) : ((0.0)));
}
if (((((((v_sy) == ((2.0))) ? 1.0 : 0.0)) && ((((v_wr2) > ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_p1 = ((v_p2 / gx_max(v_dt2, (0.0000001))) * v_dt1);
}
v_v1 = (0.0);
if ((((v_wa) < ((0.5))) ? 1.0 : 0.0)) {
v_v1 = ((1.0) - ((4.0) * std::fabs((v_p1 - (0.5)))));
} else if ((((v_wa) < ((1.5))) ? 1.0 : 0.0)) {
v_v1 = ((((2.0) * v_p1) - (1.0)) - f_blep(v_p1, v_dt1));
} else {
v_wd = (((((v_wa) < ((2.5))) ? 1.0 : 0.0)) ? (v_pwv) : ((0.5)));
v_q1 = ((v_p1 + (1.0)) - v_wd);
v_q1 = (v_q1 - std::floor(v_q1));
v_v1 = (((((((((v_p1) < (v_wd)) ? 1.0 : 0.0)) ? ((1.0)) : ((-(1.0))))) + f_blep(v_p1, v_dt1)) - f_blep(v_q1, v_dt1)) - ((((2.0) * v_wd) - (1.0))));
}
v_v2 = (0.0);
if ((((v_wb) < ((0.5))) ? 1.0 : 0.0)) {
v_v2 = std::sin(((2.0 * 3.141592653589793) * v_p2));
} else if ((((v_wb) < ((1.5))) ? 1.0 : 0.0)) {
v_v2 = ((((2.0) * v_p2) - (1.0)) - f_blep(v_p2, v_dt2));
} else if ((((v_wb) < ((2.5))) ? 1.0 : 0.0)) {
v_q2 = ((v_p2 + (1.0)) - v_pwv);
v_q2 = (v_q2 - std::floor(v_q2));
v_v2 = (((((((((v_p2) < (v_pwv)) ? 1.0 : 0.0)) ? ((1.0)) : ((-(1.0))))) + f_blep(v_p2, v_dt2)) - f_blep(v_q2, v_dt2)) - ((((2.0) * v_pwv) - (1.0))));
} else {
v_v2 = noise_();
}
v_v2l = v_v2;
v_xin = ((((v_v1 * v_g1) + (v_v2 * v_g2))) * (0.5));
v_hp0 = (v_hp0 + (((v_xin - v_hp0)) * v_ch));
v_xin = (v_xin - v_hp0);
v_sg = (((((((v_gG * v_gG) * v_gG) * v_gB) * v_s0) + (((v_gG * v_gG) * v_gB) * v_s1)) + ((v_gG * v_gB) * v_s2)) + (v_gB * v_s3));
v_uu = (f_sat((((((v_xin * (((1.0) + ((0.27) * v_kk)))) - (v_kk * v_sg))) / (((1.0) + ((((v_kk * v_gG) * v_gG) * v_gG) * v_gG)))) * (0.4))) / (0.4));
v_fv = (((v_uu - v_s0)) * v_gG);
v_y1 = (v_fv + v_s0);
v_s0 = (v_y1 + v_fv);
v_fv = (((v_y1 - v_s1)) * v_gG);
v_y2 = (v_fv + v_s1);
v_s1 = (v_y2 + v_fv);
v_fv = (((v_y2 - v_s2)) * v_gG);
v_y3 = (v_fv + v_s2);
v_s2 = (v_y3 + v_fv);
v_fv = (((v_y3 - v_s3)) * v_gG);
v_y4 = (v_fv + v_s3);
v_s3 = (v_y4 + v_fv);
v_yo = (((((v_slope) > ((0.5))) ? 1.0 : 0.0)) ? (v_y2) : (v_y4));
if ((((v_os) < ((0.5))) ? 1.0 : 0.0)) {
v_ya = v_yo;
} else {
v_yb = v_yo;
}
}
gx_poke(b_vs, v_p1, (v_vb + (0.0)), (0.0));
gx_poke(b_vs, v_p2, (v_vb + (1.0)), (0.0));
gx_poke(b_vs, v_hp0, (v_vb + (10.0)), (0.0));
gx_poke(b_vs, v_s0, (v_vb + (11.0)), (0.0));
gx_poke(b_vs, v_s1, (v_vb + (12.0)), (0.0));
gx_poke(b_vs, v_s2, (v_vb + (13.0)), (0.0));
gx_poke(b_vs, v_s3, (v_vb + (14.0)), (0.0));
gx_poke(b_vs, v_v2l, (v_vb + (16.0)), (0.0));
v_ml0 = (v_ml0 + (v_ya * v_gl));
v_mr0 = (v_mr0 + (v_ya * v_gr));
v_ml1 = (v_ml1 + (v_yb * v_gl));
v_mr1 = (v_mr1 + (v_yb * v_gr));
v_fcm = v_fco;
}
gx_poke(b_vs, v_fcm, (v_vb + (19.0)), (0.0));
v_mb = ((0.0) + (v_k * (5.0)));
gx_poke(b_meter, v_e2v1, v_mb, (0.0));
gx_poke(b_meter, gx_peek(b_vs, (v_vb + (2.0)), (0.0)), (v_mb + (1.0)), (0.0));
gx_poke(b_meter, v_fcm, (v_mb + (2.0)), (0.0));
gx_poke(b_meter, v_gon1, (v_mb + (3.0)), (0.0));
gx_poke(b_meter, v_lay, (v_mb + (4.0)), (0.0));
}
gx_poke(b_ls, v_gcu, (3.0), (0.0));
gx_poke(b_ls, v_gcl, (11.0), (0.0));
v_pa = std::fmod(((g_firp + (1.0))), (47.0));
gx_poke(b_firl, v_ml0, v_pa, (0.0));
gx_poke(b_firl, v_ml0, (v_pa + (47.0)), (0.0));
gx_poke(b_firr, v_mr0, v_pa, (0.0));
gx_poke(b_firr, v_mr0, (v_pa + (47.0)), (0.0));
v_pa = std::fmod(((v_pa + (1.0))), (47.0));
gx_poke(b_firl, v_ml1, v_pa, (0.0));
gx_poke(b_firl, v_ml1, (v_pa + (47.0)), (0.0));
gx_poke(b_firr, v_mr1, v_pa, (0.0));
gx_poke(b_firr, v_mr1, (v_pa + (47.0)), (0.0));
g_firp = v_pa;
v_start = (v_pa + (1.0));
v_sql = ((((((((((((((((((((((((((((0.00010451055827103651) * gx_peek(b_firl, (v_start + (2.0)), (0.0))) + ((-(0.00049581885120414968)) * gx_peek(b_firl, (v_start + (4.0)), (0.0)))) + ((0.0013718065034654988) * gx_peek(b_firl, (v_start + (6.0)), (0.0)))) + ((-(0.0030522379666525598)) * gx_peek(b_firl, (v_start + (8.0)), (0.0)))) + ((0.0059963595749628236) * gx_peek(b_firl, (v_start + (10.0)), (0.0)))) + ((-(0.010847625757932812)) * gx_peek(b_firl, (v_start + (12.0)), (0.0)))) + ((0.018581654022125804) * gx_peek(b_firl, (v_start + (14.0)), (0.0)))) + ((-(0.030992063476643916)) * gx_peek(b_firl, (v_start + (16.0)), (0.0)))) + ((0.052465979242486326) * gx_peek(b_firl, (v_start + (18.0)), (0.0)))) + ((-(0.099016831949696085)) * gx_peek(b_firl, (v_start + (20.0)), (0.0)))) + ((0.31588379840625153) * gx_peek(b_firl, (v_start + (22.0)), (0.0)))) + ((0.50000093938913315) * gx_peek(b_firl, (v_start + (23.0)), (0.0)))) + ((0.31588379840625158) * gx_peek(b_firl, (v_start + (24.0)), (0.0)))) + ((-(0.099016831949696071)) * gx_peek(b_firl, (v_start + (26.0)), (0.0)))) + ((0.052465979242486339) * gx_peek(b_firl, (v_start + (28.0)), (0.0)))) + ((-(0.030992063476643916)) * gx_peek(b_firl, (v_start + (30.0)), (0.0)))) + ((0.018581654022125808) * gx_peek(b_firl, (v_start + (32.0)), (0.0)))) + ((-(0.010847625757932808)) * gx_peek(b_firl, (v_start + (34.0)), (0.0)))) + ((0.0059963595749628271) * gx_peek(b_firl, (v_start + (36.0)), (0.0)))) + ((-(0.0030522379666525637)) * gx_peek(b_firl, (v_start + (38.0)), (0.0)))) + ((0.0013718065034654980) * gx_peek(b_firl, (v_start + (40.0)), (0.0)))) + ((-(0.00049581885120414968)) * gx_peek(b_firl, (v_start + (42.0)), (0.0)))) + ((0.00010451055827103799) * gx_peek(b_firl, (v_start + (44.0)), (0.0))))) * g_vol) * g_vol) * (0.42));
v_sqr = ((((((((((((((((((((((((((((0.00010451055827103651) * gx_peek(b_firr, (v_start + (2.0)), (0.0))) + ((-(0.00049581885120414968)) * gx_peek(b_firr, (v_start + (4.0)), (0.0)))) + ((0.0013718065034654988) * gx_peek(b_firr, (v_start + (6.0)), (0.0)))) + ((-(0.0030522379666525598)) * gx_peek(b_firr, (v_start + (8.0)), (0.0)))) + ((0.0059963595749628236) * gx_peek(b_firr, (v_start + (10.0)), (0.0)))) + ((-(0.010847625757932812)) * gx_peek(b_firr, (v_start + (12.0)), (0.0)))) + ((0.018581654022125804) * gx_peek(b_firr, (v_start + (14.0)), (0.0)))) + ((-(0.030992063476643916)) * gx_peek(b_firr, (v_start + (16.0)), (0.0)))) + ((0.052465979242486326) * gx_peek(b_firr, (v_start + (18.0)), (0.0)))) + ((-(0.099016831949696085)) * gx_peek(b_firr, (v_start + (20.0)), (0.0)))) + ((0.31588379840625153) * gx_peek(b_firr, (v_start + (22.0)), (0.0)))) + ((0.50000093938913315) * gx_peek(b_firr, (v_start + (23.0)), (0.0)))) + ((0.31588379840625158) * gx_peek(b_firr, (v_start + (24.0)), (0.0)))) + ((-(0.099016831949696071)) * gx_peek(b_firr, (v_start + (26.0)), (0.0)))) + ((0.052465979242486339) * gx_peek(b_firr, (v_start + (28.0)), (0.0)))) + ((-(0.030992063476643916)) * gx_peek(b_firr, (v_start + (30.0)), (0.0)))) + ((0.018581654022125808) * gx_peek(b_firr, (v_start + (32.0)), (0.0)))) + ((-(0.010847625757932808)) * gx_peek(b_firr, (v_start + (34.0)), (0.0)))) + ((0.0059963595749628271) * gx_peek(b_firr, (v_start + (36.0)), (0.0)))) + ((-(0.0030522379666525637)) * gx_peek(b_firr, (v_start + (38.0)), (0.0)))) + ((0.0013718065034654980) * gx_peek(b_firr, (v_start + (40.0)), (0.0)))) + ((-(0.00049581885120414968)) * gx_peek(b_firr, (v_start + (42.0)), (0.0)))) + ((0.00010451055827103799) * gx_peek(b_firr, (v_start + (44.0)), (0.0))))) * g_vol) * g_vol) * (0.42));
v_x_cwi = g_cwi;
v_x_cph = g_cph;
v_x_dwi = g_dwi;
v_x_dtime = g_dtime;
v_x_dlpl = g_dlpl;
v_x_dlpr = g_dlpr;
v_x_rwi = g_rwi;
v_x_awi = g_awi;
v_x_rl0 = g_rl0;
v_x_rl1 = g_rl1;
v_x_rl2 = g_rl2;
v_x_rl3 = g_rl3;
v_fxl = v_sql;
v_fxr = v_sqr;
v_cw = std::fmod(((v_x_cwi + (1.0))), (4096.0));
v_x_cwi = v_cw;
gx_poke(b_chb, (((v_fxl + v_fxr)) * (0.5)), v_cw, (0.0));
if ((((g_cho) > ((0.5))) ? 1.0 : 0.0)) {
v_crt = (((((g_cho) < ((1.5))) ? 1.0 : 0.0)) ? ((0.42)) : ((0.93)));
v_cdp2 = (((((g_cho) < ((1.5))) ? 1.0 : 0.0)) ? ((0.0034)) : ((0.0022)));
v_cp = (v_x_cph + (v_crt / v_fs));
v_cp = (v_cp - std::floor(v_cp));
v_x_cph = v_cp;
v_cdep = (v_cdp2 * v_fs);
v_cbase = ((0.0065) * v_fs);
v_crl = (v_cw - ((v_cbase + (v_cdep * std::sin(((2.0 * 3.141592653589793) * v_cp))))));
if ((((v_crl) < ((0.0))) ? 1.0 : 0.0)) {
v_crl = (v_crl + (4096.0));
}
v_ci0 = std::floor(v_crl);
v_cf0 = (v_crl - v_ci0);
v_cwl = ((gx_peek(b_chb, v_ci0, (0.0)) * (((1.0) - v_cf0))) + (gx_peek(b_chb, std::fmod(((v_ci0 + (1.0))), (4096.0)), (0.0)) * v_cf0));
v_crr = (v_cw - ((v_cbase + (v_cdep * std::sin(((2.0 * 3.141592653589793) * ((v_cp + (0.25)))))))));
if ((((v_crr) < ((0.0))) ? 1.0 : 0.0)) {
v_crr = (v_crr + (4096.0));
}
v_ci1 = std::floor(v_crr);
v_cf1 = (v_crr - v_ci1);
v_cwr = ((gx_peek(b_chb, v_ci1, (0.0)) * (((1.0) - v_cf1))) + (gx_peek(b_chb, std::fmod(((v_ci1 + (1.0))), (4096.0)), (0.0)) * v_cf1));
v_fxl = ((v_fxl * (0.72)) + (v_cwl * (0.72)));
v_fxr = ((v_fxr * (0.72)) + (v_cwr * (0.72)));
}
v_dbeats = (((((g_dlydiv) < ((0.5))) ? 1.0 : 0.0)) ? ((0.25)) : (((((((g_dlydiv) < ((1.5))) ? 1.0 : 0.0)) ? (((1.0) / (3.0))) : (((((((g_dlydiv) < ((2.5))) ? 1.0 : 0.0)) ? ((0.5)) : (((((((g_dlydiv) < ((3.5))) ? 1.0 : 0.0)) ? (((2.0) / (3.0))) : (((((((g_dlydiv) < ((4.5))) ? 1.0 : 0.0)) ? ((0.75)) : (((((((g_dlydiv) < ((5.5))) ? 1.0 : 0.0)) ? ((1.0)) : (((((((g_dlydiv) < ((6.5))) ? 1.0 : 0.0)) ? ((1.5)) : ((2.0)))))))))))))))))))));
v_dtgt = gx_min((((v_dbeats * (60.0)) / gx_max(g_tempo, (20.0))) * v_fs), (191000.0));
v_dtm2 = (v_x_dtime + (((v_dtgt - v_x_dtime)) * (0.0003)));
v_x_dtime = v_dtm2;
v_dw = std::fmod(((v_x_dwi + (1.0))), (192000.0));
v_x_dwi = v_dw;
v_drd = (v_dw - v_dtm2);
if ((((v_drd) < ((0.0))) ? 1.0 : 0.0)) {
v_drd = (v_drd + (192000.0));
}
v_di0 = std::floor(v_drd);
v_df0 = (v_drd - v_di0);
v_di1 = std::fmod(((v_di0 + (1.0))), (192000.0));
v_dol2 = ((gx_peek(b_dyl, v_di0, (0.0)) * (((1.0) - v_df0))) + (gx_peek(b_dyl, v_di1, (0.0)) * v_df0));
v_dor2 = ((gx_peek(b_dyr, v_di0, (0.0)) * (((1.0) - v_df0))) + (gx_peek(b_dyr, v_di1, (0.0)) * v_df0));
v_dtc = ((1.0) - std::exp(((((0.0) - ((2.0 * 3.141592653589793) * (((1200.0) + (((13000.0) * g_dlytone) * g_dlytone)))))) / v_fs)));
v_x_dlpl = (v_x_dlpl + (((v_dol2 - v_x_dlpl)) * v_dtc));
v_x_dlpr = (v_x_dlpr + (((v_dor2 - v_x_dlpr)) * v_dtc));
v_dfb = (g_dlyfb * (0.93));
v_din = (((((g_dlyon) > ((0.5))) ? 1.0 : 0.0)) ? ((((v_fxl + v_fxr)) * (0.5))) : ((0.0)));
v_wdl = (0.0);
v_wdr = (0.0);
if ((((g_dlypp) > ((0.5))) ? 1.0 : 0.0)) {
v_wdl = (v_din + (v_dfb * v_x_dlpr));
v_wdr = (v_dfb * v_x_dlpl);
} else {
v_wdl = (v_din + (v_dfb * v_x_dlpl));
v_wdr = (v_din + (v_dfb * v_x_dlpr));
}
gx_poke(b_dyl, std::tanh(v_wdl), v_dw, (0.0));
gx_poke(b_dyr, std::tanh(v_wdr), v_dw, (0.0));
v_fxl = (v_fxl + ((g_dlymix * (1.2)) * v_x_dlpl));
v_fxr = (v_fxr + ((g_dlymix * (1.2)) * v_x_dlpr));
v_rsc = (v_fs / (48000.0));
v_rin = (((((g_revon) > ((0.5))) ? 1.0 : 0.0)) ? ((((v_fxl + v_fxr)) * (0.35))) : ((0.0)));
v_aw = std::fmod(((v_x_awi + (1.0))), (2048.0));
v_x_awi = v_aw;
v_la = std::floor(((142.0) * v_rsc));
v_va = gx_peek(b_apa, std::fmod((((v_aw - v_la) + (2048.0))), (2048.0)), (0.0));
v_yra = (v_va - ((0.6) * v_rin));
gx_poke(b_apa, (v_rin + ((0.6) * v_yra)), v_aw, (0.0));
v_lbb = std::floor(((379.0) * v_rsc));
v_vb2 = gx_peek(b_apb, std::fmod((((v_aw - v_lbb) + (2048.0))), (2048.0)), (0.0));
v_yrb = (v_vb2 - ((0.6) * v_yra));
gx_poke(b_apb, (v_yra + ((0.6) * v_yrb)), v_aw, (0.0));
v_rw = std::fmod(((v_x_rwi + (1.0))), (8192.0));
v_x_rwi = v_rw;
v_n0 = std::floor(((1687.0) * v_rsc));
v_n1 = std::floor(((1999.0) * v_rsc));
v_n2 = std::floor(((2371.0) * v_rsc));
v_n3 = std::floor(((2753.0) * v_rsc));
v_q0 = gx_peek(b_rv0, std::fmod((((v_rw - v_n0) + (8192.0))), (8192.0)), (0.0));
v_qq1 = gx_peek(b_rv1, std::fmod((((v_rw - v_n1) + (8192.0))), (8192.0)), (0.0));
v_qq2 = gx_peek(b_rv2, std::fmod((((v_rw - v_n2) + (8192.0))), (8192.0)), (0.0));
v_q3 = gx_peek(b_rv3, std::fmod((((v_rw - v_n3) + (8192.0))), (8192.0)), (0.0));
v_rdc = ((1.0) - std::exp(((((0.0) - ((2.0 * 3.141592653589793) * (((16000.0) - ((14500.0) * g_revdamp)))))) / v_fs)));
v_x_rl0 = (v_x_rl0 + (((v_q0 - v_x_rl0)) * v_rdc));
v_x_rl1 = (v_x_rl1 + (((v_qq1 - v_x_rl1)) * v_rdc));
v_x_rl2 = (v_x_rl2 + (((v_qq2 - v_x_rl2)) * v_rdc));
v_x_rl3 = (v_x_rl3 + (((v_q3 - v_x_rl3)) * v_rdc));
v_rtime = ((0.35) + (((7.65) * g_revsize) * g_revsize));
v_g0 = (v_x_rl0 * std::pow((10.0), (((((0.0) - (3.0))) * v_n0) / ((v_fs * v_rtime)))));
v_gr1 = (v_x_rl1 * std::pow((10.0), (((((0.0) - (3.0))) * v_n1) / ((v_fs * v_rtime)))));
v_gr2 = (v_x_rl2 * std::pow((10.0), (((((0.0) - (3.0))) * v_n2) / ((v_fs * v_rtime)))));
v_g3 = (v_x_rl3 * std::pow((10.0), (((((0.0) - (3.0))) * v_n3) / ((v_fs * v_rtime)))));
v_hs = (((((v_g0 + v_gr1) + v_gr2) + v_g3)) * (0.5));
gx_poke(b_rv0, ((v_yrb + v_g0) - v_hs), v_rw, (0.0));
gx_poke(b_rv1, ((v_yrb + v_gr1) - v_hs), v_rw, (0.0));
gx_poke(b_rv2, ((v_yrb + v_gr2) - v_hs), v_rw, (0.0));
gx_poke(b_rv3, ((v_yrb + v_g3) - v_hs), v_rw, (0.0));
v_rdry = (((((g_revon) > ((0.5))) ? 1.0 : 0.0)) ? (((1.0) - ((0.25) * g_revmix))) : ((1.0)));
v_fxl = ((v_fxl * v_rdry) + ((g_revmix * (0.9)) * ((v_x_rl0 + v_x_rl2))));
v_fxr = ((v_fxr * v_rdry) + ((g_revmix * (0.9)) * ((v_x_rl1 + v_x_rl3))));
g_cwi = v_x_cwi;
g_cph = v_x_cph;
g_dwi = v_x_dwi;
g_dtime = v_x_dtime;
g_dlpl = v_x_dlpl;
g_dlpr = v_x_dlpr;
g_rwi = v_x_rwi;
g_awi = v_x_awi;
g_rl0 = v_x_rl0;
g_rl1 = v_x_rl1;
g_rl2 = v_x_rl2;
g_rl3 = v_x_rl3;
out_[0] = f_softlim(v_fxl);
out_[1] = f_softlim(v_fxr);
v_p_sc = std::fmod(((g_scpos + (1.0))), (512.0));
g_scpos = v_p_sc;
gx_poke(b_meter, (((v_sql + v_sqr)) * (0.5)), ((64.0) + v_p_sc), (0.0));
gx_poke(b_meter, v_p_sc, (46.0), (0.0));
gx_poke(b_meter, v_fs, (40.0), (0.0));
gx_poke(b_meter, v_nact, (41.0), (0.0));
gx_poke(b_meter, v_lfou, (42.0), (0.0));
gx_poke(b_meter, v_lfol, (43.0), (0.0));
g_alive = (0.0);
}
}
