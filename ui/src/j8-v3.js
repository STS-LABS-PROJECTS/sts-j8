// STS-J8 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// STS-J8 plugin face, v3 — the pages on the line's kit (ui/src/sts-v3-kit.js, sts-v3-synth.js). The J8 has two layers;
// SOUND and MOD show the one chosen (the keys on the screen, UPPER salmon-lit), PLAY shows both.
//   SOUND — the layer's two oscillators through its filter as a phosphor surface: each slice is the wave at the cutoff
//           its filter envelope gives that far into the note (front: the key goes down), the slice the lead voice is at
//           lit cyan; beside it the filter's response (with the 12 dB tap and the high-pass), which you drag
//   MOD   — the layer's LFO, ENV 1 and ENV 2 as cables to VCO 1, VCO 2, the pulse width, the VCF and the VCA; drag a
//           source onto a destination to connect it, click a cable to cut it
//   PLAY  — the eight voices as scopes, each in its layer's colour at its own cutoff; the keyboard, the voices, the layer's
//           playing and the effects on the deck
// The region ids and kinds are the device's (k: knobs, sw: switches, seg rows), so its handlers, undo and the tests reach
// every control. Appended after the kit, inside the same closure (names start j8 / v3).

function j8sounding(v) { return eng.v[v].env > 0.003; }
/** the layer keys on the screen, bottom right, under the touch overlays' reach (a click shows that layer) */
function j8LayerKeys(xr, y) {
  for (var i = 1; i >= 0; i--) {
    var w = 74, x = xr - (2 - i) * (w + 6) + 6, on = j8lay() === i, id = 'lay:' + i, hv = v3hov(id);
    R.push({ id: id, kind: 'layer', n: i, x: x, y: y, w: w, h: 24 });
    fillBox(x, y, w, 24, 3, on ? V3C.amber : BLACK, on ? 0.18 : 0.6); rr(x + 0.5, y + 0.5, w - 1, 23, 3); rgba(V3C.amber, on ? 0.9 : 0.25 + 0.4 * hv); g.set_line_width(1); g.stroke();
    if (on) glowOn(V3C.amber, 4, 0.8); text(j8LayName(i), x + w / 2, y + 16.5, F3B, 11, V3C.amber, on ? 1 : 0.55 + 0.3 * hv, 0.5, 1.4); glowOff();
  }
}
function j8layerSub() { var km = Math.round(vals.kmode); return km === 0 ? 'WHOLE' : km === 1 ? 'DUAL' : 'SPLIT · ' + noteName(vals.split); }

// ---- SOUND: the surface and the filter on the screen ------------------------------------------------------------------------------
function j8SoundScreen() {
  var x = V3X, y = V3Y, w = V3W, L = j8L(), lv = leadVoice(), note = j8note(), S = j8mix(L, note), db = j8db(L), j, v;
  v3ScreenHead(j8LayName(j8lay()), 'VCO 1 ' + J8W1[Math.round(vals[L + 'w1'])] + ' ' + spec[L + 'r1'].e[Math.round(vals[L + 'r1'])] + ' · VCO 2 ' + (vals[L + 'low2'] > 0.5 ? 'LOW FREQ' : J8W2[Math.round(vals[L + 'w2'])] + ' ' + fmt(L + 'tn2', vals[L + 'tn2']).toUpperCase()) + ' · ' + j8layerSub());
  j8LayerKeys(x + w - 22, y + V3H - 36);
  var on = []; for (v = 0; v < Q.VOICES; v++) if (j8sounding(v) && Math.round(eng.v[v].lay) === j8lay()) on.push(eng.v[v]);
  if (V3A.headA > 0.01) {   // the cutoff set, the resonance, the notes sounding in this layer
    g.save(); if (g.set_alpha) g.set_alpha(V3A.headA);
    text('CUTOFF', x + w - 22, y + 30, F3B, 11, V3C.amber, 0.6, 1, 1.4);
    v3big(hz(cutHz(shown[L + 'cut'])).toUpperCase(), x + w - 22, y + 66, 32, V3C.amber, 1);
    text('RES ' + fmt(L + 'res', vals[L + 'res']) + ' · ' + (vals[L + 'slope'] > 0.5 ? '12 dB' : '24 dB'), x + w - 22, y + 88, F3NM, 13, V3C.amber, 0.75, 1, 0);
    if (on.length) {
      text('VOICES', x + w - 22, y + 118, F3B, 11, V3C.cyan, 0.7, 1, 1.4);
      glowOn(V3C.cyan, 2.8, 0.8); text(on.slice(0, 4).map(function (e) { return noteName(e.pitch); }).join(' · ') + (on.length > 4 ? ' …' : ''), x + w - 22, y + 136, F3NM, 14, V3C.cyan, 1, 1, 0); glowOff(); dirty = true;
    }
    g.restore();
  }
  g.save(); if (g.set_alpha) g.set_alpha(1 - 0.92 * V3A.dim);
  var n = 16, e = vals[L + 'fenvs'] > 0.5 ? j8times(L, 2) : j8times(L, 1), T = Math.max(0.25, Math.min(6, e.a + e.d * 0.9)), fcs = [], sl = [];
  for (j = 0; j < n; j++) { var t = T * j / (n - 1); if (j === 0 && e.a < T / (n - 1)) t = e.a; fcs.push(j8cutAt(L, note, j8fenvAt(L, t))); }
  fcs.forEach(function (fc) { sl.push(v3thru(S, function (f) { return j8resp(L, f, fc); })); });
  var lead = j8leadFc(), hot = lead ? v3nearest(fcs, lead) : -1;
  v3surface(sl, hot, 1 / Math.max(0.5, S.peak), T);
  v3fgraph(x + 668, y + 66, 206, 112, db, j8cutAt(L, note, 0), Math.abs(vals[L + 'fenv']) > 0.5 ? j8cutAt(L, note, 1) : null, lead, { drag: true });
  g.restore();
}
/** one oscillator's two cycles in a small display */
function j8oscLcd(L, o, x, y, w, h) {
  var pts = [], i; if (o === 2 && Math.round(vals[L + 'w2']) === 3 && vals[L + 'low2'] < 0.5) { for (i = 0; i <= 96; i++) pts.push([x + w * i / 96, y + h / 2 - (h / 2 - 2) * v3noiseAt(i) * 0.8]); }
  else for (i = 0; i <= 96; i++) { var p = (2 * i / 96) % 1; pts.push([x + w * i / 96, y + h / 2 - (h / 2 - 2) * (o === 1 ? j8osc1(L, p) : j8osc2(L, p, i))]); }
  v3path(pts); glowOn(V3C.amber, 2.8, 0.8); rgba(V3C.amber, 1); g.set_line_width(1.4); g.set_line_join('round'); g.stroke(); glowOff();
}
/** a key that sets a choice to one value (lit when it holds it) */
function j8set(id, k, n, x, y, w, h, label) { var on = Math.round(vals[k]) === n; v3btn(id, x, y, w, h, label, on, { region: false, group: id }); R.push({ id: id, kind: 'setv', k: k, n: n, x: x, y: y, w: w, h: h }); }
function j8SoundDeck() {
  var T0 = V3TOP, L = j8L(), note = j8note(), lv = leadVoice();
  // VCO 1: its wave, its range, sync and cross mod
  v3title(24, 200, T0 + 12, 'VCO 1'); v3lcd(212, T0 - 2, 78, 26); j8oscLcd(L, 1, 216, T0 + 1, 70, 20);
  v3seg('sw:' + L + 'w1', L + 'w1', 24, T0 + 34, 266, 30, ['TRI', 'SAW', 'PULSE', 'SQUARE'], 4);
  v3seg('sw:' + L + 'r1', L + 'r1', 24, T0 + 72, 266, 28, ["16'", "8'", "4'", "2'"], 4, { noLed: true });
  v3knob(L + 'xmod', 64, T0 + 152, 19, 'X-MOD', T0 + 190);
  v3seg('sw:' + L + 'sync', L + 'sync', 110, T0 + 138, 180, 28, ['OFF', '2 › 1', '1 › 2'], 4, { noLed: true }); text('SYNC', 200, T0 + 190, F3S, 11, V3C.label, 1, 0.5, 0.9);

  // VCO 2: its wave, LOW FREQ, tune and fine
  v3title(330, 516, T0 + 12, 'VCO 2'); v3lcd(528, T0 - 2, 78, 26); j8oscLcd(L, 2, 532, T0 + 1, 70, 20);
  v3seg('sw:' + L + 'w2', L + 'w2', 330, T0 + 34, 276, 30, ['SINE', 'SAW', 'PULSE', 'NOISE'], 4);
  v3tog(L + 'low2', 330, T0 + 72, 132, 28, 'LOW FREQ');
  v3knob(L + 'tn2', 410, T0 + 146, 24, 'TUNE', T0 + 190); v3knob(L + 'fn2', 530, T0 + 146, 19, 'FINE', T0 + 190, { dim: vals[L + 'low2'] > 0.5 });

  // MIX: VCO 1 against VCO 2
  v3title(646, 762, T0 + 12, 'MIX');
  v3knob(L + 'vmix', 704, T0 + 112, 30, 'VCO 1 › 2', T0 + 168);

  // FILTER: the high-pass, the ladder, its slope; the response in the small display, where the lead voice is cyan
  v3title(800, 974, T0 + 12, 'FILTER'); v3lcd(986, T0 - 2, 90, 26);
  v3fgraph(990, T0 + 1, 82, 20, j8db(L), j8cutAt(L, note, 0), null, lv >= 0 && Math.round(eng.v[lv].lay) === j8lay() ? j8leadFc() : null, { small: true });
  v3knob(L + 'cut', 850, T0 + 90, 30, 'CUTOFF', T0 + 146); v3knob(L + 'res', 950, T0 + 66, 17, 'RESONANCE', T0 + 98); v3knob(L + 'fenv', 1036, T0 + 66, 17, 'ENV AMOUNT', T0 + 98);
  v3knob(L + 'hpf', 950, T0 + 158, 15, 'HPF', T0 + 188); v3knob(L + 'fkbd', 1036, T0 + 158, 15, 'KEYBOARD', T0 + 188);
  v3seg('sw:' + L + 'slope', L + 'slope', 800, T0 + 184, 100, 26, ['24 dB', '12 dB'], 4, { noLed: true });
  // the envelopes (which one moves the filter is a key on each) and the VCA
  var EY = V3EY, cw = 400;
  [[1, 24], [2, 448]].forEach(function (c) {
    var n = c[0], x = c[1], p = L + 'e' + n, kw = cw / 4;
    v3title(x, x + cw - (n === 1 ? 236 : 160), EY + 6, 'ENV ' + n);
    j8set('fv:' + n, L + 'fenvs', n - 1, x + cw - 72, EY - 10, 72, 24, '› VCF');
    v3tog(L + 'e' + n + 'kf', x + cw - 150, EY - 10, 72, 24, 'KEY');
    if (n === 1) v3tog(L + 'e1pol', x + cw - 228, EY - 10, 72, 24, 'INVERT');
    v3lcd(x, EY + 20, cw, 62); var ex = x + 12, ew = cw - 24, ey = EY + 27, eh = 48, Y = function (l) { return ey + eh - (eh - 4) * l - 2; };
    v3envLcd(j8envG(L, n, ex, ew, Y), ex, ey, ew, eh, n === 2 && lv >= 0 && Math.round(eng.v[lv].lay) === j8lay() ? eng.v[lv].env : null);
    [[p + 'a', 'ATTACK'], [p + 'd', 'DECAY'], [p + 's', 'SUSTAIN'], [p + 'r', 'RELEASE']].forEach(function (q, j) { v3knob(q[0], x + kw * (j + 0.5), EY + 114, 16, q[1], EY + 148); });
  });
  v3title(872, 1076, EY + 6, 'VCA');
  v3knob(L + 'vlev', 940, EY + 92, 28, 'LEVEL', EY + 148);
  var mx = 1030, my0 = EY + 30, my1 = EY + 130, lvl = lv >= 0 && Math.round(eng.v[lv].lay) === j8lay() ? clamp01(eng.v[lv].env) : 0;   // the lead voice's level now
  v3lcd(mx - 7, my0 - 4, 14, my1 - my0 + 8); if (lvl > 0.003) { glowOn(V3C.cyan, 4, 0.8); fillBox(mx - 3, my1 - (my1 - my0) * lvl, 6, (my1 - my0) * lvl, 1, V3C.cyan, 1); glowOff(); dirty = true; }
  text('NOW', mx, EY + 148, F3S, 11, V3C.label, 1, 0.5, 0.9);
}

// ---- MOD: the cables on the screen; the LFO, the VCO's modulation, the pulse width, the depths, wheel and bend on the deck -------
function j8ModScreen() {
  var x = V3X, y = V3Y, w = V3W, L = j8L(), C = j8cablesCfg(), nr = 0;
  for (var si = 0; si < 3; si++) for (var di = 0; di < 5; di++) { var q = j8route(si, di); if (q && q.on) nr++; }
  v3ScreenHead(nr ? nr + (nr > 1 ? ' ROUTES' : ' ROUTE') : 'NO ROUTES', j8LayName(j8lay()) + ' · VCO MOD › ' + spec[L + 'pdst'].e[Math.round(vals[L + 'pdst'])].toUpperCase());
  j8LayerKeys(x + w - 22, y + V3H - 36);
  if (V3A.headA > 0.01) {
    g.save(); if (g.set_alpha) g.set_alpha(V3A.headA);
    text('LFO', x + w - 22, y + 30, F3B, 11, V3C.amber, 0.6, 1, 1.4);
    v3big(fmt(L + 'lfor', vals[L + 'lfor']).toUpperCase(), x + w - 22, y + 62, 26, V3C.amber, 1);
    text(J8LFOW[Math.round(vals[L + 'lfow'])] + (vals[L + 'lfod'] > 0.5 ? ' · DELAY ' + fmt(L + 'lfod', vals[L + 'lfod']).toUpperCase() : ''), x + w - 22, y + 82, F3NM, 12, V3C.amber, 0.7, 1, 0);
    g.restore();
  }
  v3cables(C);
}
function j8lfoShape(L, p) { var wv = Math.round(vals[L + 'lfow']); return wv === 0 ? Math.sin(2 * Math.PI * p) : wv === 1 ? 1 - 2 * p : wv === 2 ? (p < 0.5 ? 1 : -1) : v3noiseAt(Math.floor(p * 8) + 3) * 0.9; }
function j8ModDeck() {
  var T0 = V3TOP, L = j8L(), lfo = eng.active > 0 ? Math.max(-1, Math.min(1, eng.lfo[j8lay()])) : null;
  // LFO: its wave, its rate and delay, the shape over two cycles with where it is now
  v3title(24, 420, T0 + 12, 'LFO');
  v3seg('sw:' + L + 'lfow', L + 'lfow', 24, T0 + 34, 396, 30, ['SINE', 'RAMP', 'SQUARE', 'RANDOM'], 4);
  var lx = 24, lw = 200, ly = T0 + 80, lh = 120, mid = ly + lh / 2, pts = [];
  v3lcd(lx, ly, lw, lh); hline(lx + 8, lx + lw - 8, mid, V3C.amber, 0.18);
  for (var k = 0; k <= 160; k++) pts.push([lx + 12 + (lw - 34) * k / 160, mid - (lh / 2 - 14) * j8lfoShape(L, (k / 160 * 2) % 1)]);
  v3path(pts); glowOn(V3C.amber, 2.8, 0.85); rgba(V3C.amber, 1); g.set_line_width(1.6); g.set_line_join('round'); g.stroke(); glowOff();
  if (lfo !== null) { v3circle(lx + lw - 12, mid - (lh / 2 - 14) * lfo, 4); glowOn(V3C.cyan, 4, 0.9); rgba(V3C.cyan, 1); g.fill(); glowOff(); dirty = true; }
  v3knob(L + 'lfor', 284, T0 + 132, 28, 'RATE', T0 + 186); v3knob(L + 'lfod', 380, T0 + 132, 19, 'DELAY', T0 + 186);

  // VCO MOD: the LFO's and ENV 1's depth on the pitch, and which VCO they move
  v3title(460, 760, T0 + 12, 'VCO MOD');
  v3seg('sw:' + L + 'pdst', L + 'pdst', 460, T0 + 34, 300, 30, ['VCO 2', 'BOTH', 'VCO 1'], 4);
  v3knob(L + 'plfo', 540, T0 + 132, 28, 'LFO', T0 + 186); v3knob(L + 'penv', 680, T0 + 132, 28, 'ENV 1', T0 + 186);

  // PULSE WIDTH: by hand, by ENV 1 or by the LFO
  v3title(800, 1076, T0 + 12, 'PULSE WIDTH');
  v3seg('sw:' + L + 'pwms', L + 'pwms', 800, T0 + 34, 276, 30, ['ENV 1', 'MANUAL', 'LFO'], 4);
  v3knob(L + 'pwm', 938, T0 + 132, 28, 'WIDTH', T0 + 186);
  // the LFO's depth on the filter and the amplifier; the mod wheel; the bender
  var EY = V3EY;
  v3title(24, 400, EY + 6, 'LFO DEPTH');
  v3knob(L + 'flfo', 118, EY + 84, 26, 'VCF', EY + 136); v3knob(L + 'vlfo', 306, EY + 84, 26, 'VCA', EY + 136);

  v3title(440, 740, EY + 6, 'MOD WHEEL', 'BOTH LAYERS');
  v3knob('wvco', 515, EY + 84, 26, 'VIBRATO', EY + 136); v3knob('wvcf', 665, EY + 84, 26, 'VCF', EY + 136);

  v3title(780, 1076, EY + 6, 'BENDER');
  v3knob('bendv', 854, EY + 84, 26, 'PITCH', EY + 136); v3knob('bendf', 1002, EY + 84, 26, 'VCF', EY + 136);
}

// ---- PLAY: the voices on the screen; the keyboard, voices, output, the layer's playing and the effects on the deck -----------------
function j8PlayScreen() {
  var x = V3X, y = V3Y, w = V3W, am = Math.round(vals.assign), act = 0, v;
  for (v = 0; v < Q.VOICES; v++) if (j8sounding(v)) act++;
  v3ScreenHead(j8layerSub(), spec.assign.e[am].toUpperCase() + (vals.u_hold > 0.5 || vals.l_hold > 0.5 ? ' · HOLD' : '') + (Math.round(vals.kmode) ? ' · BALANCE ' + fmt('bal', vals.bal) : ''));
  if (V3A.headA > 0.01) { glowOn(act ? V3C.cyan : V3C.amber, 3, 0.8); text(act + ' / 8', x + w - 104, y + 36, F3N, 20, act ? V3C.cyan : V3C.amber, V3A.headA, 1, 0); glowOff(); text('SOUNDING', x + w - 22, y + 35, F3B, 11, act ? V3C.cyan : V3C.amber, 0.6 * V3A.headA, 1, 1.2); }
  var gx = x + 22, gy = y + 52, gw = w - 44, gh = 186, cols = 4, gap = 12, cw = (gw - gap * 3) / cols, ch = (gh - gap) / 2, ord = [];
  for (v = 0; v < Q.VOICES; v++) if (j8sounding(v)) ord.push(v); for (v = 0; v < Q.VOICES; v++) if (ord.indexOf(v) < 0) ord.push(v);   // the sounding voices first
  for (var i = 0; i < Q.VOICES; i++) {
    var vv = ord[i], e = eng.v[vv], on = j8sounding(vv), lay = Math.round(e.lay), L = lay ? 'l_' : 'u_', note = on ? e.pitch : 48, S = j8mix(L, note), fc = on ? 16 * Math.pow(2, e.fco) : j8cutAt(L, 48, 0);
    var ys = v3thru(S, function (f) { return j8resp(L, f, fc); });
    v3scope(gx + (i % cols) * (cw + gap), gy + Math.floor(i / cols) * (ch + gap), cw, ch, ys, 1 / Math.max(0.5, S.peak), { on: on, label: 'VOICE ' + (vv + 1) + (on ? ' · ' + j8LayName(lay) : ''), note: noteName(e.pitch), level: e.env, fc: hz(fc).toUpperCase(), col: lay ? V3C.cream : V3C.cyan });
  }
}
function j8PlayDeck() {
  var T0 = V3TOP, km = Math.round(vals.kmode), am = Math.round(vals.assign), L = j8L();
  // KEYBOARD: how the two layers share the keys, how the voices are handed out, HOLD, the split, the balance, the layer the sequencer plays
  v3title(24, 520, T0 + 12, 'KEYBOARD');
  v3seg('sw:kmode', 'kmode', 24, T0 + 34, 216, 30, ['WHOLE', 'DUAL', 'SPLIT'], 4);
  v3seg('sw:assign', 'assign', 248, T0 + 34, 272, 30, ['SOLO', 'UNISON', 'POLY 1', 'POLY 2'], 4);
  v3tog('u_hold', 24, T0 + 74, 116, 28, 'HOLD UPPER'); v3tog('l_hold', 148, T0 + 74, 116, 28, 'HOLD LOWER');
  v3knob('split', 70, T0 + 158, 19, 'SPLIT', T0 + 194, { dim: km !== 2 }); v3knob('bal', 170, T0 + 158, 19, 'BALANCE', T0 + 194, { dim: km === 0 });
  g.save(); if (km === 0 && g.set_alpha) g.set_alpha(0.45);
  v3seg('sw:seqlay', 'seqlay', 268, T0 + 144, 252, 28, ['UPPER', 'LOWER'], 4); text('SEQUENCER PLAYS', 394, T0 + 194, F3S, 11, V3C.label, 1, 0.5, 0.9);
  g.restore();

  // VOICES: which are sounding (in their layer's colour), spread, unison detune, age
  v3title(560, 800, T0 + 12, 'VOICES');
  for (var v = 0; v < 8; v++) {
    var lx = 574 + v * 30, ly = T0 + 50, e = eng.v[v], sounding = j8sounding(v), lv0 = clamp01(e.env * 1.6), lc = Math.round(e.lay) ? hx('#ffd9c7') : V3C.ledOn;
    v3circle(lx, ly, 5); rgba(V3C.ledOff, 1); g.fill();
    if (sounding) { glowOn(lc, 3 + 6 * lv0, 0.9); v3circle(lx, ly, 5); rgba(lc, 0.35 + 0.65 * lv0); g.fill(); glowOff(); dirty = true; }
    text('' + (v + 1), lx, ly + 22, F3N, 12, V3C.dim, 1, 0.5, 0);
  }
  v3knob('spread', 600, T0 + 150, 19, 'SPREAD', T0 + 186); v3knob('udet', 680, T0 + 150, 19, 'DETUNE', T0 + 186, { dim: am !== 1 }); v3knob('age', 760, T0 + 150, 19, 'AGE', T0 + 186);

  // OUTPUT
  v3title(840, 1076, T0 + 12, 'OUTPUT');
  v3knob('vol', 910, T0 + 112, 30, 'VOLUME', T0 + 168); v3knob('tune', 1026, T0 + 112, 19, 'TUNE', T0 + 168);
  // the layer's playing; the effects
  var EY = V3EY;
  v3title(24, 230, EY + 6, j8LayName(j8lay()));
  ['UPPER', 'LOWER'].forEach(function (nm, j) { var id = 'lay2:' + j; v3btn(id, 240 + j * 82, EY - 10, 76, 24, nm, j8lay() === j, { region: false, group: id }); R.push({ id: id, kind: 'layer', n: j, x: 240 + j * 82, y: EY - 10, w: 76, h: 24 }); });
  [[L + 'glide', 'PORTA'], [L + 'tr', 'TRANSPOSE'], [L + 'vela', 'VEL › VCA'], [L + 'velf', 'VEL › VCF']].forEach(function (q, j) { v3knob(q[0], 24 + 100 * (j + 0.5), EY + 90, 19, q[1], EY + 134); });

  v3title(440, 540, EY + 6, 'CHORUS');
  v3seg('sw:cho', 'cho', 440, EY + 20, 100, 32, ['OFF', 'I', 'II'], 4, { noLed: true });

  var dx = 580, dw = 296, don = vals.dlyon > 0.5;
  v3title(dx, dx + dw, EY + 6, 'DELAY');
  v3tog('dlyon', dx, EY + 20, 62, 32, 'ON'); v3stepper('dlt', 'dlydiv', dx + 68, EY + 20, 108, 32, spec.dlydiv.e, spec.dlydiv.e); v3tog('dlypp', dx + 182, EY + 20, dw - 182, 32, 'PING-PONG');
  [['dlyfb', 'FEEDBACK'], ['dlymix', 'MIX'], ['dlytone', 'TONE']].forEach(function (q, j) { v3knob(q[0], dx + dw / 3 * (j + 0.5), EY + 114, 16, q[1], EY + 148, { dim: !don }); });

  var rx = 916, rw = 160, ron = vals.revon > 0.5;
  v3title(rx, rx + rw, EY + 6, 'REVERB');
  v3tog('revon', rx, EY + 20, 62, 32, 'ON');
  [['revsize', 'SIZE'], ['revdamp', 'DAMP'], ['revmix', 'MIX']].forEach(function (q, j) { v3knob(q[0], rx + rw / 3 * (j + 0.5), EY + 114, 14, q[1], EY + 148, { dim: !ron }); });
}
