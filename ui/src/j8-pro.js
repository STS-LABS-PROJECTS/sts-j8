// STS-J8 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// STS-J8 plugin face, v3 — the J8's own part of the line's plugin layer (ui/src/sts-pro.js): its colours (salmon on the
// screen), its Quick Controls (they follow the layer shown, UPPER or LOWER), the engine's own numbers for what the screen
// draws (the two oscillators and their mix, the ladder with its 12 dB tap and the high-pass, the RC envelopes, the
// cutoff an envelope reaches), the modulation as cables, the overlays that follow the touch, and its hooks. The pages
// are ui/src/j8-v3.js. ui/build.mjs appends this file after the device's code (ui/src/device.js: the brain
// and the presets) and sts-pro.js, before the kit.
var V3P = { name: 'J8', screen: '#ff8f73', deep: '#c4553c', light: '#ffd9c7', dim: '#b8705e', led: '#ff7a5c', dimAcid: '#9c5444', light2: '#ffd9c7' };
var V3PAGES = [['SOUND', 0], ['MOD', 2], ['PLAY', 3]], PAGES = V3PAGES;

// the Quick Controls hold a layer's parameter by its name without u_ / l_: they act on the layer shown
var QC_DEFAULT = ['cut', 'res', 'fenv', 'e2r', 'vol'], QC = QC_DEFAULT.slice();
var QC_CHOICES = ['w1', 'r1', 'w2', 'tn2', 'fn2', 'vmix', 'xmod', 'pwm', 'plfo', 'penv', 'hpf', 'cut', 'res', 'fenv', 'flfo', 'fkbd', 'vlev', 'vlfo', 'e1a', 'e1d', 'e1s', 'e1r', 'e2a', 'e2d', 'e2s', 'e2r', 'lfor', 'lfod', 'glide', 'tr', 'bal', 'udet', 'age', 'spread', 'vol', 'tune'];
var QC_NAMES = { w1: 'VCO 1 wave', r1: 'VCO 1 range', w2: 'VCO 2 wave', tn2: 'VCO 2 tune', fn2: 'VCO 2 fine', vmix: 'Mix 1 · 2', xmod: 'Cross mod', pwm: 'Pulse width', plfo: 'VCO LFO', penv: 'VCO ENV 1',
  hpf: 'High-pass', cut: 'Cutoff', res: 'Resonance', fenv: 'Filter env amount', flfo: 'Filter LFO', fkbd: 'Keyboard follow', vlev: 'VCA level', vlfo: 'VCA LFO',
  e1a: 'ENV 1 attack', e1d: 'ENV 1 decay', e1s: 'ENV 1 sustain', e1r: 'ENV 1 release', e2a: 'ENV 2 attack', e2d: 'ENV 2 decay', e2s: 'ENV 2 sustain', e2r: 'ENV 2 release',
  lfor: 'LFO rate', lfod: 'LFO delay', glide: 'Portamento', tr: 'Transpose', bal: 'Balance', udet: 'Unison detune', age: 'Age', spread: 'Spread', vol: 'Volume', tune: 'Tune' };
var QC_GROUPS = [['Oscillators', ['w1', 'r1', 'w2', 'tn2', 'fn2', 'vmix', 'xmod', 'pwm']], ['Filter', ['hpf', 'cut', 'res', 'fenv', 'fkbd', 'vlev']], ['Envelopes', ['e1a', 'e1d', 'e1s', 'e1r', 'e2a', 'e2d', 'e2s', 'e2r']],
  ['Mod', ['plfo', 'penv', 'flfo', 'vlfo', 'lfor', 'lfod']], ['Play', ['glide', 'tr', 'bal', 'udet', 'age', 'spread', 'tune', 'vol']]];
var V3QCLAB = { w1: 'WAVE 1', r1: 'RANGE 1', w2: 'WAVE 2', tn2: 'TUNE 2', fn2: 'FINE 2', vmix: 'MIX 1·2', xmod: 'X-MOD', pwm: 'WIDTH', plfo: 'VCO LFO', penv: 'VCO ENV', hpf: 'HPF', cut: 'CUTOFF', res: 'RESONANCE', fenv: 'ENV AMOUNT', flfo: 'VCF LFO', fkbd: 'KEYBOARD',
  vlev: 'LEVEL', vlfo: 'VCA LFO', e1a: 'E1 ATTACK', e1d: 'E1 DECAY', e1s: 'E1 SUSTAIN', e1r: 'E1 RELEASE', e2a: 'E2 ATTACK', e2d: 'E2 DECAY', e2s: 'E2 SUSTAIN', e2r: 'E2 RELEASE', lfor: 'LFO RATE', lfod: 'LFO DELAY',
  glide: 'PORTA', tr: 'TRANSPOSE', bal: 'BALANCE', udet: 'DETUNE', age: 'AGE', spread: 'SPREAD', vol: 'VOLUME', tune: 'TUNE' };
function v3QcKey(k) { return spec['u_' + k] ? LK(k) : k; }
function v3QcBase(k) { return baseKey(k); }
function infoOf(k) { return INFO[baseKey(k)] || ''; }
function j8lay() { return vals.panel > 0.5 ? 1 : 0; }
function j8L() { return vals.panel > 0.5 ? 'l_' : 'u_'; }
function j8LayName(i) { return i ? 'LOWER' : 'UPPER'; }

/** the effective value the engine plays now, in the parameter's units (the cyan arc): the lead voice's cutoff */
function modNow(k) {
  if (k !== LK('cut')) return null;
  var lv = leadVoice(); if (lv < 0) return null;
  return eng.v[lv].fco / 10.3 * 100;   // the engine reports octaves over 16 Hz; CUTOFF is 10.3 octaves over 16 Hz
}

// ---- the engine's numbers, for drawing only — L is a layer's prefix (u_ / l_) ----------------------------
function j8v(L, k) { return shown[L + k]; }
/** an RC envelope n (1, 2) of a layer: times in seconds (attack to the top, decay and release to −60 dB) */
function j8times(L, n) { var p = L + 'e' + n; return { a: 0.001 * Math.pow(5000, vals[p + 'a'] / 100), d: 0.002 * Math.pow(7500, vals[p + 'd'] / 100), s: vals[p + 's'] / 100, r: 0.002 * Math.pow(7500, vals[p + 'r'] / 100) }; }
function j8env(L, n, t) { var e = j8times(L, n); if (t < e.a) return Math.min(1, 1.25 * (1 - Math.exp(-t / (0.62 * e.a)))); return e.s + (1 - e.s) * Math.exp(-(t - e.a) / (0.145 * e.d)); }
function j8att(e) { return function (u) { return Math.min(1, 1.25 * (1 - Math.exp(-u * e.a / (0.62 * e.a)))); }; }
/** the level the filter's envelope gives (ENV 1, maybe inverted, or ENV 2) t seconds into the note */
function j8fenvAt(L, t) { if (vals[L + 'fenvs'] > 0.5) return j8env(L, 2, t); var e1 = j8env(L, 1, t); return vals[L + 'e1pol'] > 0.5 ? 1 - e1 : e1; }
/** the cutoff (Hz) for a note and an envelope level: CUTOFF + ENV × 9 octaves + the keyboard's follow */
function j8cutAt(L, note, env) { var o = j8v(L, 'cut') / 100 * 10.3 + j8v(L, 'fenv') / 100 * 9 * env + j8v(L, 'fkbd') / 100 * (note - 60) / 12; return Math.min(16 * Math.pow(2, Math.max(0, Math.min(11, o))), 21000); }
function j8hpHz(L) { var hv = j8v(L, 'hpf') / 100; return 8 + 2400 * hv * hv * hv; }
/** the ladder (24 dB from the fourth stage, 12 dB from the second) after the one-pole high-pass: [re, im] at f */
function j8resp(L, f, fc) {
  var res = j8v(L, 'res') / 100, k = 3.62 * res * (1.08 - 0.08 * Math.min(1, fc / 16000)), x = f / fc, ar = 1 - x * x, ai = 2 * x, br = ar * ar - ai * ai + k, bi = 2 * ar * ai, d = br * br + bi * bi, g0 = 1 + 0.27 * k;
  var hr = g0 * br / d, hi = -g0 * bi / d;
  if (vals[L + 'slope'] > 0.5) { var tr = hr * ar - hi * ai, ti = hr * ai + hi * ar; hr = tr; hi = ti; }   // the second stage's tap: × (1 + jx)²
  if (j8v(L, 'hpf') > 0.5) { var y = f / j8hpHz(L), dr = 1 + y * y, pr = (y * y) / dr, pi = y / dr, nr = hr * pr - hi * pi, ni = hr * pi + hi * pr; hr = nr; hi = ni; }   // jy / (1 + jy)
  return [hr, hi];
}
function j8db(L) { return function (f, fc) { var h = j8resp(L, f, fc); return 10 * Math.log(h[0] * h[0] + h[1] * h[1] + 1e-12) / Math.LN10; }; }
/** VCO 1 and VCO 2 in words */
var J8W1 = ['TRIANGLE', 'SAW', 'PULSE', 'SQUARE'], J8W2 = ['SINE', 'SAW', 'PULSE', 'NOISE'];
function j8duty(L) { var pw = j8v(L, 'pwm') / 100, src = Math.round(vals[L + 'pwms']), q = src === 1 ? pw : src === 2 ? pw * 0.5 : pw; return Math.max(0.03, Math.min(0.97, 0.5 - 0.46 * q)); }
function j8osc1(L, p) { var w = Math.round(vals[L + 'w1']); return w === 0 ? 1 - 4 * Math.abs(p - 0.5) : w === 1 ? 2 * p - 1 : (p < (w === 2 ? j8duty(L) : 0.5) ? 1 : -1); }
function j8osc2(L, p, i) { var w = Math.round(vals[L + 'w2']); return w === 0 ? Math.sin(2 * Math.PI * p) : w === 1 ? 2 * p - 1 : w === 2 ? (p < j8duty(L) ? 1 : -1) : v3noiseAt(i); }
/** VCO 1's frequency and VCO 2's over it, for a note */
function j8freqs(L, note) {
  var f1 = 440 * Math.pow(2, (note + (Math.round(vals[L + 'r1']) - 1) * 12 - 69) / 12);
  var f2 = vals[L + 'low2'] > 0.5 ? 0.5 * Math.pow(2, (j8v(L, 'tn2') + 12) / 4.5) : 440 * Math.pow(2, (note + j8v(L, 'tn2') + j8v(L, 'fn2') / 200 - 69) / 12);
  return { f1: f1, r: f2 / f1 };
}
/** the mixer's output over two cycles of VCO 1 (sync either way, cross mod by VCO 2), and its spectrum */
function j8mix(L, note) {
  note = Math.round(note);
  var key = [note, vals[L + 'w1'], vals[L + 'r1'], vals[L + 'w2'], shown[L + 'tn2'], shown[L + 'fn2'], vals[L + 'low2'], vals[L + 'sync'], shown[L + 'xmod'], shown[L + 'vmix'], shown[L + 'pwm'], vals[L + 'pwms']].map(function (v) { return Math.round(v * 20); }).join(',');
  var fr = j8freqs(L, note), r = fr.r, vm = j8v(L, 'vmix') / 100, g1 = Math.min(1, 2 - 2 * vm), g2 = Math.min(1, 2 * vm), sy = Math.round(vals[L + 'sync']), xm = Math.pow(j8v(L, 'xmod') / 100, 2) * 5;
  var p1 = 0, p2 = 0, dt = 2 / V3N;
  return v3spec(L, key, fr.f1, function (t, i) {
    var v2 = j8osc2(L, p2, i), v1 = j8osc1(L, p1), s = (v1 * g1 + v2 * g2) * 0.5;
    var d1 = dt * (1 + xm * v2), d2 = dt * r; p1 += d1; p2 += d2;
    if (p1 >= 1) { p1 -= 1; if (sy === 1) p2 = d1 > 0 ? p1 / d1 * d2 : 0; }
    if (p2 >= 1) { p2 -= 1; if (sy === 2) p1 = p2 / Math.max(d2, 1e-7) * d1; }
    return s;
  });
}
/** an envelope's geometry in a box (the RC shapes on one time axis) */
function j8envG(L, n, x, w, Y) { var e = j8times(L, n); return v3adsrGeom(e, x, w, Y, j8att(e), v3expFall); }
function j8note() { var lv = leadVoice(); return lv >= 0 ? eng.v[lv].pitch : 60; }
function j8leadFc() { var lv = leadVoice(); return lv >= 0 ? 16 * Math.pow(2, eng.v[lv].fco) : null; }

// ---- the modulation of the layer shown: three sources, five destinations; a cable is an amount and its switch ---------------------
var J8SRC = ['LFO', 'ENV 1', 'ENV 2'], J8DST = ['VCO 1', 'VCO 2', 'PW', 'VCF', 'VCA'];
/** the pitch modulation goes to VCO 2, both, or VCO 1 (one switch for the LFO and ENV 1) */
function j8pdstHas(L, di) { var d = Math.round(vals[L + 'pdst']); return di === 0 ? d >= 1 : d <= 1; }
function j8route(si, di) {
  var L = j8L();
  if (di <= 1) { if (si === 2) return null; var a = si === 0 ? vals[L + 'plfo'] / 100 : Math.abs(vals[L + 'penv']) / 100; return { amt: a, on: a > 0.004 && j8pdstHas(L, di) }; }
  if (di === 2) { if (si === 2) return null; var src = Math.round(vals[L + 'pwms']); return { amt: vals[L + 'pwm'] / 100, on: si === 0 ? src === 2 : src === 0 }; }
  if (di === 3) { if (si === 0) return { amt: vals[L + 'flfo'] / 100, on: vals[L + 'flfo'] > 0.4 }; var es = Math.round(vals[L + 'fenvs']); return { amt: vals[L + 'fenv'] / 100, on: vals[L + 'fenv'] > 0.4 && es === si - 1 }; }
  if (si === 0) return { amt: vals[L + 'vlfo'] / 100, on: vals[L + 'vlfo'] > 0.4 };
  return null;
}
function j8ensure(k, v) { if (vals[k] < 0.5 && vals[k] > -0.5) setVal(k, v); }
function j8link(si, di) {
  var L = j8L();
  if (di <= 1) {
    var other = j8route(0, 1 - di), other2 = j8route(1, 1 - di), keep = (other && other.on) || (other2 && other2.on);
    setVal(L + 'pdst', keep ? 1 : di === 0 ? 2 : 0); j8ensure(L + (si === 0 ? 'plfo' : 'penv'), 30);
    return J8SRC[si] + ' → ' + J8DST[di] + (keep ? ' (the LFO and ENV 1 go to both)' : '');
  }
  if (di === 2) { setVal(L + 'pwms', si === 0 ? 2 : 0); j8ensure(L + 'pwm', 40); return null; }
  if (di === 3) { if (si === 0) j8ensure(L + 'flfo', 30); else { setVal(L + 'fenvs', si - 1); j8ensure(L + 'fenv', 40); } return null; }
  j8ensure(L + 'vlfo', 30); return null;
}
function j8cut(si, di) {
  var L = j8L();
  if (di <= 1) { if (Math.round(vals[L + 'pdst']) === 1) setVal(L + 'pdst', di === 0 ? 0 : 2); else setVal(L + (si === 0 ? 'plfo' : 'penv'), 0); return; }
  if (di === 2) { setVal(L + 'pwms', 1); return; }
  if (di === 3) { setVal(L + (si === 0 ? 'flfo' : 'fenv'), 0); return; }
  setVal(L + 'vlfo', 0);
}
function j8why(si) { return si === 0 ? 'reaches every destination' : si === 1 ? 'reaches the VCOs, the pulse width and the VCF' : 'reaches the VCF; it always shapes the VCA'; }
function j8cablesCfg() {
  var L = j8L(), lv = eng.active > 0 ? Math.max(-1, Math.min(1, eng.lfo[j8lay()])) : null;
  return { src: [['LFO', J8LFOW[Math.round(vals[L + 'lfow'])] + ' · ' + fmt(L + 'lfor', vals[L + 'lfor']), lv], ['ENV 1', vals[L + 'e1pol'] > 0.5 ? 'INVERTED' : '', null], ['ENV 2', '', null]],
    dst: J8DST, route: j8route, link: j8link, cut: j8cut, why: j8why };
}
var J8LFOW = ['SINE', 'RAMP', 'SQUARE', 'RANDOM'];

// ---- the overlays that follow the touch: the filter, an envelope, the oscillators ------------------------------------------------
function v3ProductTouchKind(k) {
  var b = baseKey(k); if (b === k && !spec['u_' + b]) return 'readout';
  if (/^(cut|res|fenv|fkbd|hpf|velf)$/.test(b)) return 'filter';
  if (/^e1[adsr]$/.test(b)) return 'env1'; if (/^e2[adsr]$/.test(b)) return 'env2';
  if (/^(tn2|fn2|vmix|xmod|pwm)$/.test(b)) return 'osc';
  return 'readout';
}
function v3ProductTouch(tc, H) {
  var k = tc.key, kind = tc.kind, L = k.slice(0, 2) === 'l_' ? 'l_' : 'u_', note = j8note(), lead = L === j8L() ? j8leadFc() : null, i;
  if (kind === 'filter') {
    var fc = j8cutAt(L, note, 0), reach = Math.abs(vals[L + 'fenv']) > 0.5 ? j8cutAt(L, note, 1) : null;
    v3ftouch(H, j8db(L), fc, reach, lead, j8LayName(L === 'l_' ? 1 : 0) + ' · ' + (vals[L + 'slope'] > 0.5 ? '12 dB' : '24 dB'),
      [[L + 'cut', 'CUT', fmt(L + 'cut', vals[L + 'cut'])], [L + 'res', 'RES', fmt(L + 'res', vals[L + 'res'])], [L + 'fenv', 'ENV', fmt(L + 'fenv', vals[L + 'fenv'])], [L + 'fkbd', 'KBD', fmt(L + 'fkbd', vals[L + 'fkbd'])], [L + 'hpf', 'HPF', fmt(L + 'hpf', vals[L + 'hpf'])]]);
    return true;
  }
  if (kind === 'env1' || kind === 'env2') {
    var n = +kind.slice(3), st = baseKey(k).charAt(2), x = H.x0 + 70, w = H.w0 - 140, y = H.y0 + 68, h = 108, Y = function (l) { return y + h - (h - 6) * l - 3; }, G = j8envG(L, n, x, w, Y), p = L + 'e' + n, lv = leadVoice();
    v3envTouch(H, G, st, v3adsrLab(G, st, Y, x), n === 2 && lv >= 0 && L === j8L() ? eng.v[lv].env : null, 'ENV ' + n, [[p + 'a', 'A', fmt(p + 'a', vals[p + 'a'])], [p + 'd', 'D', fmt(p + 'd', vals[p + 'd'])], [p + 's', 'S', fmt(p + 's', vals[p + 's'])], [p + 'r', 'R', fmt(p + 'r', vals[p + 'r'])]]);
    return true;
  }
  if (kind === 'osc') {   // the mixer's output over two cycles of VCO 1, as the oscillators make it (before the filter)
    var S = j8mix(L, note), wv = S.wave, ow = [], ox = H.x0 + 120, ow0 = H.w0 - 240, oy = H.y0 + 66, oh = 112;
    hline(ox, ox + ow0, oy + oh / 2, V3C.amber, 0.2);
    for (i = 0; i < V3N; i++) ow.push([ox + ow0 * i / (V3N - 1), oy + oh / 2 - (oh / 2 - 6) * wv[i] / Math.max(0.5, S.peak)]);
    v3path(ow); glowOn(V3C.amber, 6, 0.8); rgba(V3C.amber, 1); g.set_line_width(2.2); g.set_line_join('round'); g.stroke(); glowOff();
    H.head('VCO 1 + VCO 2');
    H.legend([[L + 'tn2', 'TUNE', fmt(L + 'tn2', vals[L + 'tn2'])], [L + 'fn2', 'FINE', fmt(L + 'fn2', vals[L + 'fn2'])], [L + 'vmix', 'MIX', fmt(L + 'vmix', vals[L + 'vmix'])], [L + 'xmod', 'X-MOD', fmt(L + 'xmod', vals[L + 'xmod'])], [L + 'pwm', 'PW', fmt(L + 'pwm', vals[L + 'pwm'])]]);
    return true;
  }
  return false;
}

// ---- the J8's hooks into the line's plugin layer (ui/src/sts-pro.js) ------------------------------------------------------------
function productPage() { if (page === 0) v3Page(j8SoundScreen, j8SoundDeck); else if (page === 2) v3Page(j8ModScreen, j8ModDeck); else v3Page(j8PlayScreen, j8PlayDeck); }
function productPanelOpen() { return false; }
function productClick(r, x, y, cmd, sh) {
  if (page === 4 && patternClick(r)) { dirty = true; return true; }   // the device's pattern bar answers on its own SEQ page number
  if (r.kind === 'fscr') return v3fscrClick(x, y, r, LK('cut'), LK('res'));
  if (r.kind === 'mnode' || r.kind === 'mcable') return v3cableClick(r, x, y);
  if (r.kind === 'setv') { gestureStart(); setVal(r.k, r.n); gestureEnd(); dirty = true; return true; }
  if (r.kind === 'layer') { gestureStart(); setVal('panel', r.n); gestureEnd(); dirty = true; return true; }
  return false;
}
function productDrag(x, y, but, cmd, sh) {
  if (drag.id === 'fscr') return v3fscrDrag(x, y, but, sh);
  if (drag.id === 'mlink') return v3cableDrag(x, y, but);
  return false;
}
function productTip(id) {
  if (id.indexOf('bt:') === 0) return [{ 0: 'SOUND', 2: 'MOD', 3: 'PLAY' }[+id.slice(3)], { 0: 'The layer’s oscillators, filter and envelopes', 2: 'The layer’s LFO and its modulation: drag a source onto a destination on the screen', 3: 'The keyboard, the voices, the layer’s playing and the effects' }[+id.slice(3)]];
  if (id.indexOf('lay:') === 0) return [j8LayName(+id.slice(4)), 'Show and edit this layer'];
  if (id === 'fscr') return ['Filter', 'Drag sideways for CUTOFF, up or down for RESONANCE (Shift: finer)'];
  if (id.indexOf('fv:') === 0) return ['Filter envelope', 'Which envelope moves the cutoff'];
  var ct = v3cableTip(id); if (ct !== undefined) return ct;
  return undefined;
}
