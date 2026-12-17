// STS-J8 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// The parameter table (order = the host's parameter ids: append, never reorder). ui/params.json lists the same
// parameters for the interface: change both together.
#pragma once

enum EParam {
  kUW1 = 0, kUR1, kUW2, kUTn2, kUFn2, kULow2, kUSync, kUXmod, kUVmix, kUPwm, kUPwms, kUPlfo, kUPenv, kUPdst, kUHpf, kUCut, kURes, kUSlope, kUFenv, kUFenvs, kUFlfo, kUFkbd, kUVlev, kUVlfo, kUE1a, kUE1d, kUE1s, kUE1r, kUE1kf, kUE1pol, kUE2a, kUE2d, kUE2s, kUE2r, kUE2kf, kULfow, kULfor, kULfod, kUGlide, kUVelf, kUVela, kUTr, kUHold, kLW1, kLR1, kLW2, kLTn2, kLFn2, kLLow2, kLSync, kLXmod, kLVmix, kLPwm, kLPwms, kLPlfo, kLPenv, kLPdst, kLHpf, kLCut, kLRes, kLSlope, kLFenv, kLFenvs, kLFlfo, kLFkbd, kLVlev, kLVlfo, kLE1a, kLE1d, kLE1s, kLE1r, kLE1kf, kLE1pol, kLE2a, kLE2d, kLE2s, kLE2r, kLE2kf, kLLfow, kLLfor, kLLfod, kLGlide, kLVelf, kLVela, kLTr, kLHold, kKmode, kAssign, kSplit, kPanel, kUdet, kBal, kAge, kSpread, kVol, kTune, kBendv, kBendf, kWvco, kWvcf, kCho, kDlyon, kDlydiv, kDlyfb, kDlymix, kDlytone, kDlypp, kRevon, kRevsize, kRevdamp, kRevmix,
  kNumParams
};

struct J8ParamSpec { const char* key; const char* name; const char* shortName; double min, max, init;
  int nEnum; const char* const* enumLabels; const char* unit; const char* gen; double scale, off; };

static const char* const kE0[] = { "Triangle", "Saw", "Pulse", "Square" };
static const char* const kE1[] = { "16'", "8'", "4'", "2'" };
static const char* const kE2[] = { "Sine", "Saw", "Pulse", "Noise" };
static const char* const kE3[] = { "Off", "On" };
static const char* const kE4[] = { "Off", "2 → 1", "1 → 2" };
static const char* const kE5[] = { "ENV 1", "Manual", "LFO" };
static const char* const kE6[] = { "VCO 2", "Both", "VCO 1" };
static const char* const kE7[] = { "24 dB", "12 dB" };
static const char* const kE8[] = { "ENV 1", "ENV 2" };
static const char* const kE9[] = { "Normal", "Inverted" };
static const char* const kE10[] = { "Sine", "Ramp", "Square", "Random" };
static const char* const kE11[] = { "Whole", "Dual", "Split" };
static const char* const kE12[] = { "Solo", "Unison", "Poly 1", "Poly 2" };
static const char* const kE13[] = { "Upper", "Lower" };
static const char* const kE14[] = { "Off", "I", "II" };
static const char* const kE15[] = { "1/16", "1/8T", "1/8", "1/4T", "1/8D", "1/4", "1/4D", "1/2" };

static const J8ParamSpec kJ8Params[kNumParams] = {
  { "u_w1", "Upper VCO 1 Wave", "Wave 1", 0.0, 3.0, 1.0, 4, kE0, "enum", "u_w1", 1.0, 0.0 },
  { "u_r1", "Upper VCO 1 Range", "Range 1", 0.0, 3.0, 1.0, 4, kE1, "enum", "u_r1", 1.0, 0.0 },
  { "u_w2", "Upper VCO 2 Wave", "Wave 2", 0.0, 3.0, 1.0, 4, kE2, "enum", "u_w2", 1.0, 0.0 },
  { "u_tn2", "Upper VCO 2 Tune", "Tune 2", -12.0, 24.0, 0.0, 0, nullptr, "st", "u_tn2", 1.0, 0.0 },
  { "u_fn2", "Upper VCO 2 Fine", "Fine 2", -100.0, 100.0, 12.0, 0, nullptr, "pct", "u_fn2", 0.01, 0.0 },
  { "u_low2", "Upper VCO 2 Low Freq", "Low 2", 0.0, 1.0, 0.0, 2, kE3, "enum", "u_low2", 1.0, 0.0 },
  { "u_sync", "Upper Sync", "Sync", 0.0, 2.0, 0.0, 3, kE4, "enum", "u_sync", 1.0, 0.0 },
  { "u_xmod", "Upper Cross Mod", "X-Mod", 0.0, 100.0, 0.0, 0, nullptr, "pct", "u_xmod", 0.01, 0.0 },
  { "u_vmix", "Upper Source Mix", "Mix", 0.0, 100.0, 50.0, 0, nullptr, "pct", "u_vmix", 0.01, 0.0 },
  { "u_pwm", "Upper Pulse Width", "PW", 0.0, 100.0, 0.0, 0, nullptr, "pct", "u_pwm", 0.01, 0.0 },
  { "u_pwms", "Upper PW Source", "PW Src", 0.0, 2.0, 1.0, 3, kE5, "enum", "u_pwms", 1.0, 0.0 },
  { "u_plfo", "Upper VCO LFO Mod", "VCO LFO", 0.0, 100.0, 0.0, 0, nullptr, "pct", "u_plfo", 0.01, 0.0 },
  { "u_penv", "Upper VCO ENV Mod", "VCO ENV", -100.0, 100.0, 0.0, 0, nullptr, "pct", "u_penv", 0.01, 0.0 },
  { "u_pdst", "Upper VCO Mod Dest", "Mod Dest", 0.0, 2.0, 1.0, 3, kE6, "enum", "u_pdst", 1.0, 0.0 },
  { "u_hpf", "Upper HPF", "HPF", 0.0, 100.0, 0.0, 0, nullptr, "pct", "u_hpf", 0.01, 0.0 },
  { "u_cut", "Upper Cutoff", "Cutoff", 0.0, 100.0, 70.0, 0, nullptr, "pct", "u_cut", 0.01, 0.0 },
  { "u_res", "Upper Resonance", "Reso", 0.0, 100.0, 0.0, 0, nullptr, "pct", "u_res", 0.01, 0.0 },
  { "u_slope", "Upper Slope", "Slope", 0.0, 1.0, 0.0, 2, kE7, "enum", "u_slope", 1.0, 0.0 },
  { "u_fenv", "Upper VCF ENV Mod", "VCF ENV", 0.0, 100.0, 30.0, 0, nullptr, "pct", "u_fenv", 0.01, 0.0 },
  { "u_fenvs", "Upper VCF ENV Select", "ENV Sel", 0.0, 1.0, 0.0, 2, kE8, "enum", "u_fenvs", 1.0, 0.0 },
  { "u_flfo", "Upper VCF LFO Mod", "VCF LFO", 0.0, 100.0, 0.0, 0, nullptr, "pct", "u_flfo", 0.01, 0.0 },
  { "u_fkbd", "Upper VCF Key Follow", "Key Flw", 0.0, 100.0, 50.0, 0, nullptr, "pct", "u_fkbd", 0.01, 0.0 },
  { "u_vlev", "Upper VCA Level", "Level", 0.0, 100.0, 80.0, 0, nullptr, "pct", "u_vlev", 0.01, 0.0 },
  { "u_vlfo", "Upper VCA LFO Mod", "VCA LFO", 0.0, 100.0, 0.0, 0, nullptr, "pct", "u_vlfo", 0.01, 0.0 },
  { "u_e1a", "Upper ENV 1 Attack", "E1 A", 0.0, 100.0, 0.0, 0, nullptr, "pct", "u_e1a", 0.01, 0.0 },
  { "u_e1d", "Upper ENV 1 Decay", "E1 D", 0.0, 100.0, 45.0, 0, nullptr, "pct", "u_e1d", 0.01, 0.0 },
  { "u_e1s", "Upper ENV 1 Sustain", "E1 S", 0.0, 100.0, 40.0, 0, nullptr, "pct", "u_e1s", 0.01, 0.0 },
  { "u_e1r", "Upper ENV 1 Release", "E1 R", 0.0, 100.0, 30.0, 0, nullptr, "pct", "u_e1r", 0.01, 0.0 },
  { "u_e1kf", "Upper ENV 1 Key Follow", "E1 Key", 0.0, 1.0, 0.0, 2, kE3, "enum", "u_e1kf", 1.0, 0.0 },
  { "u_e1pol", "Upper ENV 1 Polarity", "E1 Pol", 0.0, 1.0, 0.0, 2, kE9, "enum", "u_e1pol", 1.0, 0.0 },
  { "u_e2a", "Upper ENV 2 Attack", "E2 A", 0.0, 100.0, 0.0, 0, nullptr, "pct", "u_e2a", 0.01, 0.0 },
  { "u_e2d", "Upper ENV 2 Decay", "E2 D", 0.0, 100.0, 50.0, 0, nullptr, "pct", "u_e2d", 0.01, 0.0 },
  { "u_e2s", "Upper ENV 2 Sustain", "E2 S", 0.0, 100.0, 100.0, 0, nullptr, "pct", "u_e2s", 0.01, 0.0 },
  { "u_e2r", "Upper ENV 2 Release", "E2 R", 0.0, 100.0, 30.0, 0, nullptr, "pct", "u_e2r", 0.01, 0.0 },
  { "u_e2kf", "Upper ENV 2 Key Follow", "E2 Key", 0.0, 1.0, 0.0, 2, kE3, "enum", "u_e2kf", 1.0, 0.0 },
  { "u_lfow", "Upper LFO Wave", "LFO Wave", 0.0, 3.0, 0.0, 4, kE10, "enum", "u_lfow", 1.0, 0.0 },
  { "u_lfor", "Upper LFO Rate", "LFO Rate", 0.0, 100.0, 55.0, 0, nullptr, "pct", "u_lfor", 0.01, 0.0 },
  { "u_lfod", "Upper LFO Delay", "LFO Dly", 0.0, 100.0, 0.0, 0, nullptr, "pct", "u_lfod", 0.01, 0.0 },
  { "u_glide", "Upper Portamento", "Porta", 0.0, 100.0, 0.0, 0, nullptr, "pct", "u_glide", 0.01, 0.0 },
  { "u_velf", "Upper Velocity → VCF", "Vel VCF", 0.0, 100.0, 0.0, 0, nullptr, "pct", "u_velf", 0.01, 0.0 },
  { "u_vela", "Upper Velocity → VCA", "Vel VCA", 0.0, 100.0, 30.0, 0, nullptr, "pct", "u_vela", 0.01, 0.0 },
  { "u_tr", "Upper Transpose", "Transp", -24.0, 24.0, 0.0, 0, nullptr, "st", "u_tr", 1.0, 0.0 },
  { "u_hold", "Upper Hold", "Hold", 0.0, 1.0, 0.0, 2, kE3, "enum", nullptr, 1.0, 0.0 },
  { "l_w1", "Lower VCO 1 Wave", "Wave 1", 0.0, 3.0, 1.0, 4, kE0, "enum", "l_w1", 1.0, 0.0 },
  { "l_r1", "Lower VCO 1 Range", "Range 1", 0.0, 3.0, 1.0, 4, kE1, "enum", "l_r1", 1.0, 0.0 },
  { "l_w2", "Lower VCO 2 Wave", "Wave 2", 0.0, 3.0, 1.0, 4, kE2, "enum", "l_w2", 1.0, 0.0 },
  { "l_tn2", "Lower VCO 2 Tune", "Tune 2", -12.0, 24.0, 0.0, 0, nullptr, "st", "l_tn2", 1.0, 0.0 },
  { "l_fn2", "Lower VCO 2 Fine", "Fine 2", -100.0, 100.0, 12.0, 0, nullptr, "pct", "l_fn2", 0.01, 0.0 },
  { "l_low2", "Lower VCO 2 Low Freq", "Low 2", 0.0, 1.0, 0.0, 2, kE3, "enum", "l_low2", 1.0, 0.0 },
  { "l_sync", "Lower Sync", "Sync", 0.0, 2.0, 0.0, 3, kE4, "enum", "l_sync", 1.0, 0.0 },
  { "l_xmod", "Lower Cross Mod", "X-Mod", 0.0, 100.0, 0.0, 0, nullptr, "pct", "l_xmod", 0.01, 0.0 },
  { "l_vmix", "Lower Source Mix", "Mix", 0.0, 100.0, 50.0, 0, nullptr, "pct", "l_vmix", 0.01, 0.0 },
  { "l_pwm", "Lower Pulse Width", "PW", 0.0, 100.0, 0.0, 0, nullptr, "pct", "l_pwm", 0.01, 0.0 },
  { "l_pwms", "Lower PW Source", "PW Src", 0.0, 2.0, 1.0, 3, kE5, "enum", "l_pwms", 1.0, 0.0 },
  { "l_plfo", "Lower VCO LFO Mod", "VCO LFO", 0.0, 100.0, 0.0, 0, nullptr, "pct", "l_plfo", 0.01, 0.0 },
  { "l_penv", "Lower VCO ENV Mod", "VCO ENV", -100.0, 100.0, 0.0, 0, nullptr, "pct", "l_penv", 0.01, 0.0 },
  { "l_pdst", "Lower VCO Mod Dest", "Mod Dest", 0.0, 2.0, 1.0, 3, kE6, "enum", "l_pdst", 1.0, 0.0 },
  { "l_hpf", "Lower HPF", "HPF", 0.0, 100.0, 0.0, 0, nullptr, "pct", "l_hpf", 0.01, 0.0 },
  { "l_cut", "Lower Cutoff", "Cutoff", 0.0, 100.0, 45.0, 0, nullptr, "pct", "l_cut", 0.01, 0.0 },
  { "l_res", "Lower Resonance", "Reso", 0.0, 100.0, 0.0, 0, nullptr, "pct", "l_res", 0.01, 0.0 },
  { "l_slope", "Lower Slope", "Slope", 0.0, 1.0, 0.0, 2, kE7, "enum", "l_slope", 1.0, 0.0 },
  { "l_fenv", "Lower VCF ENV Mod", "VCF ENV", 0.0, 100.0, 40.0, 0, nullptr, "pct", "l_fenv", 0.01, 0.0 },
  { "l_fenvs", "Lower VCF ENV Select", "ENV Sel", 0.0, 1.0, 0.0, 2, kE8, "enum", "l_fenvs", 1.0, 0.0 },
  { "l_flfo", "Lower VCF LFO Mod", "VCF LFO", 0.0, 100.0, 0.0, 0, nullptr, "pct", "l_flfo", 0.01, 0.0 },
  { "l_fkbd", "Lower VCF Key Follow", "Key Flw", 0.0, 100.0, 50.0, 0, nullptr, "pct", "l_fkbd", 0.01, 0.0 },
  { "l_vlev", "Lower VCA Level", "Level", 0.0, 100.0, 80.0, 0, nullptr, "pct", "l_vlev", 0.01, 0.0 },
  { "l_vlfo", "Lower VCA LFO Mod", "VCA LFO", 0.0, 100.0, 0.0, 0, nullptr, "pct", "l_vlfo", 0.01, 0.0 },
  { "l_e1a", "Lower ENV 1 Attack", "E1 A", 0.0, 100.0, 0.0, 0, nullptr, "pct", "l_e1a", 0.01, 0.0 },
  { "l_e1d", "Lower ENV 1 Decay", "E1 D", 0.0, 100.0, 45.0, 0, nullptr, "pct", "l_e1d", 0.01, 0.0 },
  { "l_e1s", "Lower ENV 1 Sustain", "E1 S", 0.0, 100.0, 40.0, 0, nullptr, "pct", "l_e1s", 0.01, 0.0 },
  { "l_e1r", "Lower ENV 1 Release", "E1 R", 0.0, 100.0, 30.0, 0, nullptr, "pct", "l_e1r", 0.01, 0.0 },
  { "l_e1kf", "Lower ENV 1 Key Follow", "E1 Key", 0.0, 1.0, 0.0, 2, kE3, "enum", "l_e1kf", 1.0, 0.0 },
  { "l_e1pol", "Lower ENV 1 Polarity", "E1 Pol", 0.0, 1.0, 0.0, 2, kE9, "enum", "l_e1pol", 1.0, 0.0 },
  { "l_e2a", "Lower ENV 2 Attack", "E2 A", 0.0, 100.0, 0.0, 0, nullptr, "pct", "l_e2a", 0.01, 0.0 },
  { "l_e2d", "Lower ENV 2 Decay", "E2 D", 0.0, 100.0, 50.0, 0, nullptr, "pct", "l_e2d", 0.01, 0.0 },
  { "l_e2s", "Lower ENV 2 Sustain", "E2 S", 0.0, 100.0, 80.0, 0, nullptr, "pct", "l_e2s", 0.01, 0.0 },
  { "l_e2r", "Lower ENV 2 Release", "E2 R", 0.0, 100.0, 30.0, 0, nullptr, "pct", "l_e2r", 0.01, 0.0 },
  { "l_e2kf", "Lower ENV 2 Key Follow", "E2 Key", 0.0, 1.0, 0.0, 2, kE3, "enum", "l_e2kf", 1.0, 0.0 },
  { "l_lfow", "Lower LFO Wave", "LFO Wave", 0.0, 3.0, 0.0, 4, kE10, "enum", "l_lfow", 1.0, 0.0 },
  { "l_lfor", "Lower LFO Rate", "LFO Rate", 0.0, 100.0, 55.0, 0, nullptr, "pct", "l_lfor", 0.01, 0.0 },
  { "l_lfod", "Lower LFO Delay", "LFO Dly", 0.0, 100.0, 0.0, 0, nullptr, "pct", "l_lfod", 0.01, 0.0 },
  { "l_glide", "Lower Portamento", "Porta", 0.0, 100.0, 0.0, 0, nullptr, "pct", "l_glide", 0.01, 0.0 },
  { "l_velf", "Lower Velocity → VCF", "Vel VCF", 0.0, 100.0, 0.0, 0, nullptr, "pct", "l_velf", 0.01, 0.0 },
  { "l_vela", "Lower Velocity → VCA", "Vel VCA", 0.0, 100.0, 30.0, 0, nullptr, "pct", "l_vela", 0.01, 0.0 },
  { "l_tr", "Lower Transpose", "Transp", -24.0, 24.0, 0.0, 0, nullptr, "st", "l_tr", 1.0, 0.0 },
  { "l_hold", "Lower Hold", "Hold", 0.0, 1.0, 0.0, 2, kE3, "enum", nullptr, 1.0, 0.0 },
  { "kmode", "Key Mode", "Key Mode", 0.0, 2.0, 0.0, 3, kE11, "enum", nullptr, 1.0, 0.0 },
  { "assign", "Assign Mode", "Assign", 0.0, 3.0, 2.0, 4, kE12, "enum", nullptr, 1.0, 0.0 },
  { "split", "Split Point", "Split", 24.0, 96.0, 60.0, 0, nullptr, "note", nullptr, 1.0, 0.0 },
  { "panel", "Panel", "Panel", 0.0, 1.0, 0.0, 2, kE13, "enum", nullptr, 1.0, 0.0 },
  { "udet", "Unison Detune", "Uni Det", 0.0, 100.0, 30.0, 0, nullptr, "pct", nullptr, 0.01, 0.0 },
  { "bal", "Balance", "Balance", 0.0, 100.0, 50.0, 0, nullptr, "pct", "bal", 0.01, 0.0 },
  { "age", "Age", "Age", 0.0, 100.0, 30.0, 0, nullptr, "pct", "age", 0.01, 0.0 },
  { "spread", "Spread", "Spread", 0.0, 100.0, 30.0, 0, nullptr, "pct", "spread", 0.01, 0.0 },
  { "vol", "Volume", "Volume", 0.0, 100.0, 50.0, 0, nullptr, "pct", "vol", 0.02, 0.0 },
  { "tune", "Master Tune", "Tune", -100.0, 100.0, 0.0, 0, nullptr, "pct", "tune", 0.01, 0.0 },
  { "bendv", "Bend → VCO", "Bend VCO", 0.0, 12.0, 2.0, 0, nullptr, "int", "bendv", 1.0, 0.0 },
  { "bendf", "Bend → VCF", "Bend VCF", 0.0, 100.0, 0.0, 0, nullptr, "pct", "bendf", 0.01, 0.0 },
  { "wvco", "Wheel → VCO", "Whl VCO", 0.0, 100.0, 30.0, 0, nullptr, "pct", "wvco", 0.01, 0.0 },
  { "wvcf", "Wheel → VCF", "Whl VCF", 0.0, 100.0, 0.0, 0, nullptr, "pct", "wvcf", 0.01, 0.0 },
  { "cho", "Chorus", "Chorus", 0.0, 2.0, 0.0, 3, kE14, "enum", "cho", 1.0, 0.0 },
  { "dlyon", "Delay On", "Delay On", 0.0, 1.0, 0.0, 2, kE3, "enum", "dlyon", 1.0, 0.0 },
  { "dlydiv", "Delay Time", "Dly Time", 0.0, 7.0, 4.0, 8, kE15, "enum", "dlydiv", 1.0, 0.0 },
  { "dlyfb", "Delay Feedback", "Dly Fb", 0.0, 100.0, 35.0, 0, nullptr, "pct", "dlyfb", 0.01, 0.0 },
  { "dlymix", "Delay Mix", "Dly Mix", 0.0, 100.0, 25.0, 0, nullptr, "pct", "dlymix", 0.01, 0.0 },
  { "dlytone", "Delay Tone", "Dly Tone", 0.0, 100.0, 55.0, 0, nullptr, "pct", "dlytone", 0.01, 0.0 },
  { "dlypp", "Ping-Pong", "Ping-Pong", 0.0, 1.0, 1.0, 2, kE3, "enum", "dlypp", 1.0, 0.0 },
  { "revon", "Reverb On", "Reverb On", 0.0, 1.0, 0.0, 2, kE3, "enum", "revon", 1.0, 0.0 },
  { "revsize", "Reverb Size", "Rev Size", 0.0, 100.0, 45.0, 0, nullptr, "pct", "revsize", 0.01, 0.0 },
  { "revdamp", "Reverb Damp", "Rev Damp", 0.0, 100.0, 50.0, 0, nullptr, "pct", "revdamp", 0.01, 0.0 },
  { "revmix", "Reverb Mix", "Rev Mix", 0.0, 100.0, 22.0, 0, nullptr, "pct", "revmix", 0.01, 0.0 },
};

// the older plugin (with the sequencer): its parameter count, and where each of its parameters is now (−1: gone)
constexpr int kJ8LegacyParams = 202;
static const int kJ8LegacyMap[kJ8LegacyParams] = { 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 107, 108, 109, 110, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1 };

constexpr int kJ8MeterLen = 576;
constexpr int kJ8Voices = 8, kJ8VtStride = 5, kJ8MVoice = 0, kJ8MVStride = 5;
constexpr int kJ8MeterBuf = 1024, kJ8VtabBuf = 64;
