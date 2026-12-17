// STS-J8 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// STS-J8 · developed by Stereotape Syndicate — STS LABS
// made by the plugin build
var VERSION = "1.0.0";
var STS_MARK = [["M",0.5,0],["C",0.63261,0,0.75978,0.05268,0.85355,0.14645],["C",0.94732,0.24021,1,0.36739,1,0.5],["C",1,0.63261,0.94732,0.75978,0.85355,0.85355],["C",0.75978,0.94732,0.63261,1,0.5,1],["C",0.36739,1,0.24021,0.94732,0.14645,0.85355],["C",0.05268,0.75978,0,0.63261,0,0.5],["C",0,0.36739,0.05268,0.24021,0.14645,0.14645],["C",0.24021,0.05268,0.36739,0,0.5,0],["Z"],["M",0.5,0.11803],["C",0.45831,0.11803,0.41733,0.12485,0.37854,0.13786],["L",0.43927,0.31893],["C",0.41505,0.32705,0.3927,0.33996,0.37355,0.35687],["L",0.24711,0.21374],["C",0.24122,0.21894,0.23549,0.22433,0.22991,0.22991],["C",0.17643,0.28338,0.14045,0.35108,0.12565,0.42412],["L",0.31282,0.46206],["C",0.30775,0.4871,0.30775,0.5129,0.31282,0.53794],["L",0.12565,0.57588],["C",0.14045,0.64891,0.17643,0.71661,0.22991,0.77009],["C",0.23549,0.77567,0.24123,0.78106,0.24711,0.78626],["L",0.37355,0.64313],["C",0.3927,0.66004,0.41505,0.67295,0.43927,0.68107],["L",0.37854,0.86214],["C",0.41733,0.87515,0.45831,0.88197,0.5,0.88197],["C",0.54169,0.88197,0.58267,0.87515,0.62146,0.86214],["L",0.56073,0.68107],["C",0.58495,0.67295,0.6073,0.66004,0.62645,0.64313],["L",0.75289,0.78626],["C",0.75877,0.78106,0.76451,0.77567,0.77009,0.77009],["C",0.82357,0.71661,0.85955,0.64891,0.87435,0.57588],["L",0.68718,0.53794],["C",0.69225,0.5129,0.69225,0.4871,0.68718,0.46206],["L",0.87435,0.42412],["C",0.85955,0.35108,0.82357,0.28338,0.77009,0.22991],["C",0.76451,0.22433,0.75877,0.21894,0.75289,0.21374],["L",0.62645,0.35687],["C",0.6073,0.33996,0.58495,0.32705,0.56073,0.31893],["L",0.62146,0.13786],["C",0.58267,0.12485,0.54168,0.11803,0.5,0.11803],["Z"]];
var Q = {"VOICES":8,"VT_STRIDE":5,"M_VOICE":0,"M_VSTRIDE":5,"M_FS":40,"M_ACTIVE":41,"M_LFOU":42,"M_LFOL":43,"METER_STEP":44,"M_STEPN":45,"M_SCPOS":46,"PAT_STRIDE":5,"ARP":100,"SCOPE":64,"SCOPE_LEN":512};
var PARAMS = [{"k":"u_w1","n":"Upper VCO 1 Wave","s":"Wave 1","type":"enum","e":["Triangle","Saw","Pulse","Square"],"init":1,"gen":"u_w1"},{"k":"u_r1","n":"Upper VCO 1 Range","s":"Range 1","type":"enum","e":["16'","8'","4'","2'"],"init":1,"gen":"u_r1"},{"k":"u_w2","n":"Upper VCO 2 Wave","s":"Wave 2","type":"enum","e":["Sine","Saw","Pulse","Noise"],"init":1,"gen":"u_w2"},{"k":"u_tn2","n":"Upper VCO 2 Tune","s":"Tune 2","type":"float","min":-12,"max":24,"init":0,"gen":"u_tn2","scale":1,"unit":"st"},{"k":"u_fn2","n":"Upper VCO 2 Fine","s":"Fine 2","type":"float","min":-100,"max":100,"init":12,"gen":"u_fn2","scale":0.01,"unit":"pct"},{"k":"u_low2","n":"Upper VCO 2 Low Freq","s":"Low 2","type":"enum","e":["Off","On"],"init":0,"gen":"u_low2"},{"k":"u_sync","n":"Upper Sync","s":"Sync","type":"enum","e":["Off","2 → 1","1 → 2"],"init":0,"gen":"u_sync"},{"k":"u_xmod","n":"Upper Cross Mod","s":"X-Mod","type":"float","min":0,"max":100,"init":0,"gen":"u_xmod","scale":0.01,"unit":"pct"},{"k":"u_vmix","n":"Upper Source Mix","s":"Mix","type":"float","min":0,"max":100,"init":50,"gen":"u_vmix","scale":0.01,"unit":"pct"},{"k":"u_pwm","n":"Upper Pulse Width","s":"PW","type":"float","min":0,"max":100,"init":0,"gen":"u_pwm","scale":0.01,"unit":"pct"},{"k":"u_pwms","n":"Upper PW Source","s":"PW Src","type":"enum","e":["ENV 1","Manual","LFO"],"init":1,"gen":"u_pwms"},{"k":"u_plfo","n":"Upper VCO LFO Mod","s":"VCO LFO","type":"float","min":0,"max":100,"init":0,"gen":"u_plfo","scale":0.01,"unit":"pct"},{"k":"u_penv","n":"Upper VCO ENV Mod","s":"VCO ENV","type":"float","min":-100,"max":100,"init":0,"gen":"u_penv","scale":0.01,"unit":"pct"},{"k":"u_pdst","n":"Upper VCO Mod Dest","s":"Mod Dest","type":"enum","e":["VCO 2","Both","VCO 1"],"init":1,"gen":"u_pdst"},{"k":"u_hpf","n":"Upper HPF","s":"HPF","type":"float","min":0,"max":100,"init":0,"gen":"u_hpf","scale":0.01,"unit":"pct"},{"k":"u_cut","n":"Upper Cutoff","s":"Cutoff","type":"float","min":0,"max":100,"init":70,"gen":"u_cut","scale":0.01,"unit":"pct"},{"k":"u_res","n":"Upper Resonance","s":"Reso","type":"float","min":0,"max":100,"init":0,"gen":"u_res","scale":0.01,"unit":"pct"},{"k":"u_slope","n":"Upper Slope","s":"Slope","type":"enum","e":["24 dB","12 dB"],"init":0,"gen":"u_slope"},{"k":"u_fenv","n":"Upper VCF ENV Mod","s":"VCF ENV","type":"float","min":0,"max":100,"init":30,"gen":"u_fenv","scale":0.01,"unit":"pct"},{"k":"u_fenvs","n":"Upper VCF ENV Select","s":"ENV Sel","type":"enum","e":["ENV 1","ENV 2"],"init":0,"gen":"u_fenvs"},{"k":"u_flfo","n":"Upper VCF LFO Mod","s":"VCF LFO","type":"float","min":0,"max":100,"init":0,"gen":"u_flfo","scale":0.01,"unit":"pct"},{"k":"u_fkbd","n":"Upper VCF Key Follow","s":"Key Flw","type":"float","min":0,"max":100,"init":50,"gen":"u_fkbd","scale":0.01,"unit":"pct"},{"k":"u_vlev","n":"Upper VCA Level","s":"Level","type":"float","min":0,"max":100,"init":80,"gen":"u_vlev","scale":0.01,"unit":"pct"},{"k":"u_vlfo","n":"Upper VCA LFO Mod","s":"VCA LFO","type":"float","min":0,"max":100,"init":0,"gen":"u_vlfo","scale":0.01,"unit":"pct"},{"k":"u_e1a","n":"Upper ENV 1 Attack","s":"E1 A","type":"float","min":0,"max":100,"init":0,"gen":"u_e1a","scale":0.01,"unit":"pct"},{"k":"u_e1d","n":"Upper ENV 1 Decay","s":"E1 D","type":"float","min":0,"max":100,"init":45,"gen":"u_e1d","scale":0.01,"unit":"pct"},{"k":"u_e1s","n":"Upper ENV 1 Sustain","s":"E1 S","type":"float","min":0,"max":100,"init":40,"gen":"u_e1s","scale":0.01,"unit":"pct"},{"k":"u_e1r","n":"Upper ENV 1 Release","s":"E1 R","type":"float","min":0,"max":100,"init":30,"gen":"u_e1r","scale":0.01,"unit":"pct"},{"k":"u_e1kf","n":"Upper ENV 1 Key Follow","s":"E1 Key","type":"enum","e":["Off","On"],"init":0,"gen":"u_e1kf"},{"k":"u_e1pol","n":"Upper ENV 1 Polarity","s":"E1 Pol","type":"enum","e":["Normal","Inverted"],"init":0,"gen":"u_e1pol"},{"k":"u_e2a","n":"Upper ENV 2 Attack","s":"E2 A","type":"float","min":0,"max":100,"init":0,"gen":"u_e2a","scale":0.01,"unit":"pct"},{"k":"u_e2d","n":"Upper ENV 2 Decay","s":"E2 D","type":"float","min":0,"max":100,"init":50,"gen":"u_e2d","scale":0.01,"unit":"pct"},{"k":"u_e2s","n":"Upper ENV 2 Sustain","s":"E2 S","type":"float","min":0,"max":100,"init":100,"gen":"u_e2s","scale":0.01,"unit":"pct"},{"k":"u_e2r","n":"Upper ENV 2 Release","s":"E2 R","type":"float","min":0,"max":100,"init":30,"gen":"u_e2r","scale":0.01,"unit":"pct"},{"k":"u_e2kf","n":"Upper ENV 2 Key Follow","s":"E2 Key","type":"enum","e":["Off","On"],"init":0,"gen":"u_e2kf"},{"k":"u_lfow","n":"Upper LFO Wave","s":"LFO Wave","type":"enum","e":["Sine","Ramp","Square","Random"],"init":0,"gen":"u_lfow"},{"k":"u_lfor","n":"Upper LFO Rate","s":"LFO Rate","type":"float","min":0,"max":100,"init":55,"gen":"u_lfor","scale":0.01,"unit":"pct"},{"k":"u_lfod","n":"Upper LFO Delay","s":"LFO Dly","type":"float","min":0,"max":100,"init":0,"gen":"u_lfod","scale":0.01,"unit":"pct"},{"k":"u_glide","n":"Upper Portamento","s":"Porta","type":"float","min":0,"max":100,"init":0,"gen":"u_glide","scale":0.01,"unit":"pct"},{"k":"u_velf","n":"Upper Velocity → VCF","s":"Vel VCF","type":"float","min":0,"max":100,"init":0,"gen":"u_velf","scale":0.01,"unit":"pct"},{"k":"u_vela","n":"Upper Velocity → VCA","s":"Vel VCA","type":"float","min":0,"max":100,"init":30,"gen":"u_vela","scale":0.01,"unit":"pct"},{"k":"u_tr","n":"Upper Transpose","s":"Transp","type":"float","min":-24,"max":24,"init":0,"gen":"u_tr","scale":1,"unit":"st"},{"k":"u_hold","n":"Upper Hold","s":"Hold","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"l_w1","n":"Lower VCO 1 Wave","s":"Wave 1","type":"enum","e":["Triangle","Saw","Pulse","Square"],"init":1,"gen":"l_w1"},{"k":"l_r1","n":"Lower VCO 1 Range","s":"Range 1","type":"enum","e":["16'","8'","4'","2'"],"init":1,"gen":"l_r1"},{"k":"l_w2","n":"Lower VCO 2 Wave","s":"Wave 2","type":"enum","e":["Sine","Saw","Pulse","Noise"],"init":1,"gen":"l_w2"},{"k":"l_tn2","n":"Lower VCO 2 Tune","s":"Tune 2","type":"float","min":-12,"max":24,"init":0,"gen":"l_tn2","scale":1,"unit":"st"},{"k":"l_fn2","n":"Lower VCO 2 Fine","s":"Fine 2","type":"float","min":-100,"max":100,"init":12,"gen":"l_fn2","scale":0.01,"unit":"pct"},{"k":"l_low2","n":"Lower VCO 2 Low Freq","s":"Low 2","type":"enum","e":["Off","On"],"init":0,"gen":"l_low2"},{"k":"l_sync","n":"Lower Sync","s":"Sync","type":"enum","e":["Off","2 → 1","1 → 2"],"init":0,"gen":"l_sync"},{"k":"l_xmod","n":"Lower Cross Mod","s":"X-Mod","type":"float","min":0,"max":100,"init":0,"gen":"l_xmod","scale":0.01,"unit":"pct"},{"k":"l_vmix","n":"Lower Source Mix","s":"Mix","type":"float","min":0,"max":100,"init":50,"gen":"l_vmix","scale":0.01,"unit":"pct"},{"k":"l_pwm","n":"Lower Pulse Width","s":"PW","type":"float","min":0,"max":100,"init":0,"gen":"l_pwm","scale":0.01,"unit":"pct"},{"k":"l_pwms","n":"Lower PW Source","s":"PW Src","type":"enum","e":["ENV 1","Manual","LFO"],"init":1,"gen":"l_pwms"},{"k":"l_plfo","n":"Lower VCO LFO Mod","s":"VCO LFO","type":"float","min":0,"max":100,"init":0,"gen":"l_plfo","scale":0.01,"unit":"pct"},{"k":"l_penv","n":"Lower VCO ENV Mod","s":"VCO ENV","type":"float","min":-100,"max":100,"init":0,"gen":"l_penv","scale":0.01,"unit":"pct"},{"k":"l_pdst","n":"Lower VCO Mod Dest","s":"Mod Dest","type":"enum","e":["VCO 2","Both","VCO 1"],"init":1,"gen":"l_pdst"},{"k":"l_hpf","n":"Lower HPF","s":"HPF","type":"float","min":0,"max":100,"init":0,"gen":"l_hpf","scale":0.01,"unit":"pct"},{"k":"l_cut","n":"Lower Cutoff","s":"Cutoff","type":"float","min":0,"max":100,"init":45,"gen":"l_cut","scale":0.01,"unit":"pct"},{"k":"l_res","n":"Lower Resonance","s":"Reso","type":"float","min":0,"max":100,"init":0,"gen":"l_res","scale":0.01,"unit":"pct"},{"k":"l_slope","n":"Lower Slope","s":"Slope","type":"enum","e":["24 dB","12 dB"],"init":0,"gen":"l_slope"},{"k":"l_fenv","n":"Lower VCF ENV Mod","s":"VCF ENV","type":"float","min":0,"max":100,"init":40,"gen":"l_fenv","scale":0.01,"unit":"pct"},{"k":"l_fenvs","n":"Lower VCF ENV Select","s":"ENV Sel","type":"enum","e":["ENV 1","ENV 2"],"init":0,"gen":"l_fenvs"},{"k":"l_flfo","n":"Lower VCF LFO Mod","s":"VCF LFO","type":"float","min":0,"max":100,"init":0,"gen":"l_flfo","scale":0.01,"unit":"pct"},{"k":"l_fkbd","n":"Lower VCF Key Follow","s":"Key Flw","type":"float","min":0,"max":100,"init":50,"gen":"l_fkbd","scale":0.01,"unit":"pct"},{"k":"l_vlev","n":"Lower VCA Level","s":"Level","type":"float","min":0,"max":100,"init":80,"gen":"l_vlev","scale":0.01,"unit":"pct"},{"k":"l_vlfo","n":"Lower VCA LFO Mod","s":"VCA LFO","type":"float","min":0,"max":100,"init":0,"gen":"l_vlfo","scale":0.01,"unit":"pct"},{"k":"l_e1a","n":"Lower ENV 1 Attack","s":"E1 A","type":"float","min":0,"max":100,"init":0,"gen":"l_e1a","scale":0.01,"unit":"pct"},{"k":"l_e1d","n":"Lower ENV 1 Decay","s":"E1 D","type":"float","min":0,"max":100,"init":45,"gen":"l_e1d","scale":0.01,"unit":"pct"},{"k":"l_e1s","n":"Lower ENV 1 Sustain","s":"E1 S","type":"float","min":0,"max":100,"init":40,"gen":"l_e1s","scale":0.01,"unit":"pct"},{"k":"l_e1r","n":"Lower ENV 1 Release","s":"E1 R","type":"float","min":0,"max":100,"init":30,"gen":"l_e1r","scale":0.01,"unit":"pct"},{"k":"l_e1kf","n":"Lower ENV 1 Key Follow","s":"E1 Key","type":"enum","e":["Off","On"],"init":0,"gen":"l_e1kf"},{"k":"l_e1pol","n":"Lower ENV 1 Polarity","s":"E1 Pol","type":"enum","e":["Normal","Inverted"],"init":0,"gen":"l_e1pol"},{"k":"l_e2a","n":"Lower ENV 2 Attack","s":"E2 A","type":"float","min":0,"max":100,"init":0,"gen":"l_e2a","scale":0.01,"unit":"pct"},{"k":"l_e2d","n":"Lower ENV 2 Decay","s":"E2 D","type":"float","min":0,"max":100,"init":50,"gen":"l_e2d","scale":0.01,"unit":"pct"},{"k":"l_e2s","n":"Lower ENV 2 Sustain","s":"E2 S","type":"float","min":0,"max":100,"init":80,"gen":"l_e2s","scale":0.01,"unit":"pct"},{"k":"l_e2r","n":"Lower ENV 2 Release","s":"E2 R","type":"float","min":0,"max":100,"init":30,"gen":"l_e2r","scale":0.01,"unit":"pct"},{"k":"l_e2kf","n":"Lower ENV 2 Key Follow","s":"E2 Key","type":"enum","e":["Off","On"],"init":0,"gen":"l_e2kf"},{"k":"l_lfow","n":"Lower LFO Wave","s":"LFO Wave","type":"enum","e":["Sine","Ramp","Square","Random"],"init":0,"gen":"l_lfow"},{"k":"l_lfor","n":"Lower LFO Rate","s":"LFO Rate","type":"float","min":0,"max":100,"init":55,"gen":"l_lfor","scale":0.01,"unit":"pct"},{"k":"l_lfod","n":"Lower LFO Delay","s":"LFO Dly","type":"float","min":0,"max":100,"init":0,"gen":"l_lfod","scale":0.01,"unit":"pct"},{"k":"l_glide","n":"Lower Portamento","s":"Porta","type":"float","min":0,"max":100,"init":0,"gen":"l_glide","scale":0.01,"unit":"pct"},{"k":"l_velf","n":"Lower Velocity → VCF","s":"Vel VCF","type":"float","min":0,"max":100,"init":0,"gen":"l_velf","scale":0.01,"unit":"pct"},{"k":"l_vela","n":"Lower Velocity → VCA","s":"Vel VCA","type":"float","min":0,"max":100,"init":30,"gen":"l_vela","scale":0.01,"unit":"pct"},{"k":"l_tr","n":"Lower Transpose","s":"Transp","type":"float","min":-24,"max":24,"init":0,"gen":"l_tr","scale":1,"unit":"st"},{"k":"l_hold","n":"Lower Hold","s":"Hold","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"kmode","n":"Key Mode","s":"Key Mode","type":"enum","e":["Whole","Dual","Split"],"init":0,"gen":null},{"k":"assign","n":"Assign Mode","s":"Assign","type":"enum","e":["Solo","Unison","Poly 1","Poly 2"],"init":2,"gen":null},{"k":"split","n":"Split Point","s":"Split","type":"float","min":24,"max":96,"init":60,"gen":null,"scale":1,"unit":"note"},{"k":"panel","n":"Panel","s":"Panel","type":"enum","e":["Upper","Lower"],"init":0,"gen":null},{"k":"udet","n":"Unison Detune","s":"Uni Det","type":"float","min":0,"max":100,"init":30,"gen":null,"scale":0.01,"unit":"pct"},{"k":"bal","n":"Balance","s":"Balance","type":"float","min":0,"max":100,"init":50,"gen":"bal","scale":0.01,"unit":"pct"},{"k":"age","n":"Age","s":"Age","type":"float","min":0,"max":100,"init":30,"gen":"age","scale":0.01,"unit":"pct"},{"k":"spread","n":"Spread","s":"Spread","type":"float","min":0,"max":100,"init":30,"gen":"spread","scale":0.01,"unit":"pct"},{"k":"vol","n":"Volume","s":"Volume","type":"float","min":0,"max":100,"init":50,"gen":"vol","scale":0.02,"unit":"pct"},{"k":"tune","n":"Master Tune","s":"Tune","type":"float","min":-100,"max":100,"init":0,"gen":"tune","scale":0.01,"unit":"pct"},{"k":"bendv","n":"Bend → VCO","s":"Bend VCO","type":"float","min":0,"max":12,"init":2,"gen":"bendv","scale":1,"unit":"int"},{"k":"bendf","n":"Bend → VCF","s":"Bend VCF","type":"float","min":0,"max":100,"init":0,"gen":"bendf","scale":0.01,"unit":"pct"},{"k":"wvco","n":"Wheel → VCO","s":"Whl VCO","type":"float","min":0,"max":100,"init":30,"gen":"wvco","scale":0.01,"unit":"pct"},{"k":"wvcf","n":"Wheel → VCF","s":"Whl VCF","type":"float","min":0,"max":100,"init":0,"gen":"wvcf","scale":0.01,"unit":"pct"},{"k":"cho","n":"Chorus","s":"Chorus","type":"enum","e":["Off","I","II"],"init":0,"gen":"cho"},{"k":"dlyon","n":"Delay On","s":"Delay On","type":"enum","e":["Off","On"],"init":0,"gen":"dlyon"},{"k":"dlydiv","n":"Delay Time","s":"Dly Time","type":"enum","e":["1/16","1/8T","1/8","1/4T","1/8D","1/4","1/4D","1/2"],"init":4,"gen":"dlydiv"},{"k":"dlyfb","n":"Delay Feedback","s":"Dly Fb","type":"float","min":0,"max":100,"init":35,"gen":"dlyfb","scale":0.01,"unit":"pct"},{"k":"dlymix","n":"Delay Mix","s":"Dly Mix","type":"float","min":0,"max":100,"init":25,"gen":"dlymix","scale":0.01,"unit":"pct"},{"k":"dlytone","n":"Delay Tone","s":"Dly Tone","type":"float","min":0,"max":100,"init":55,"gen":"dlytone","scale":0.01,"unit":"pct"},{"k":"dlypp","n":"Ping-Pong","s":"Ping-Pong","type":"enum","e":["Off","On"],"init":1,"gen":"dlypp"},{"k":"revon","n":"Reverb On","s":"Reverb On","type":"enum","e":["Off","On"],"init":0,"gen":"revon"},{"k":"revsize","n":"Reverb Size","s":"Rev Size","type":"float","min":0,"max":100,"init":45,"gen":"revsize","scale":0.01,"unit":"pct"},{"k":"revdamp","n":"Reverb Damp","s":"Rev Damp","type":"float","min":0,"max":100,"init":50,"gen":"revdamp","scale":0.01,"unit":"pct"},{"k":"revmix","n":"Reverb Mix","s":"Rev Mix","type":"float","min":0,"max":100,"init":22,"gen":"revmix","scale":0.01,"unit":"pct"}];
var LAYER_KEYS = ["w1","r1","w2","tn2","fn2","low2","sync","xmod","vmix","pwm","pwms","plfo","penv","pdst","hpf","cut","res","slope","fenv","fenvs","flfo","fkbd","vlev","vlfo","e1a","e1d","e1s","e1r","e1kf","e1pol","e2a","e2d","e2s","e2r","e2kf","lfow","lfor","lfod","glide","velf","vela","tr","hold"];
var FACTORY = [{"name":"Pads & Strings","presets":[{"n":"Init","s":{"u_w1":1,"u_r1":1,"u_w2":1,"u_tn2":0,"u_fn2":12,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":50,"u_pwm":0,"u_pwms":1,"u_plfo":0,"u_penv":0,"u_pdst":1,"u_hpf":0,"u_cut":70,"u_res":0,"u_slope":0,"u_fenv":30,"u_fenvs":0,"u_flfo":0,"u_fkbd":50,"u_vlev":80,"u_vlfo":0,"u_e1a":0,"u_e1d":45,"u_e1s":40,"u_e1r":30,"u_e1kf":0,"u_e1pol":0,"u_e2a":0,"u_e2d":50,"u_e2s":100,"u_e2r":30,"u_e2kf":0,"u_lfow":0,"u_lfor":55,"u_lfod":0,"u_glide":0,"u_velf":0,"u_vela":30,"u_tr":0,"u_hold":0,"l_w1":1,"l_r1":1,"l_w2":1,"l_tn2":0,"l_fn2":12,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":50,"l_pwm":0,"l_pwms":1,"l_plfo":0,"l_penv":0,"l_pdst":1,"l_hpf":0,"l_cut":45,"l_res":0,"l_slope":0,"l_fenv":40,"l_fenvs":0,"l_flfo":0,"l_fkbd":50,"l_vlev":80,"l_vlfo":0,"l_e1a":0,"l_e1d":45,"l_e1s":40,"l_e1r":30,"l_e1kf":0,"l_e1pol":0,"l_e2a":0,"l_e2d":50,"l_e2s":80,"l_e2r":30,"l_e2kf":0,"l_lfow":0,"l_lfor":55,"l_lfod":0,"l_glide":0,"l_velf":0,"l_vela":30,"l_tr":0,"l_hold":0,"kmode":0,"assign":2,"split":60,"udet":30,"bal":50,"age":30,"spread":30,"vol":50,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Warm Saws","s":{"u_w1":1,"u_r1":1,"u_w2":1,"u_tn2":0,"u_fn2":16,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":50,"u_pwm":0,"u_pwms":1,"u_plfo":0,"u_penv":0,"u_pdst":1,"u_hpf":0,"u_cut":50,"u_res":10,"u_slope":0,"u_fenv":16,"u_fenvs":0,"u_flfo":0,"u_fkbd":50,"u_vlev":80,"u_vlfo":0,"u_e1a":60,"u_e1d":65,"u_e1s":70,"u_e1r":60,"u_e1kf":0,"u_e1pol":0,"u_e2a":52,"u_e2d":60,"u_e2s":90,"u_e2r":62,"u_e2kf":0,"u_lfow":0,"u_lfor":55,"u_lfod":0,"u_glide":0,"u_velf":0,"u_vela":20,"u_tr":0,"u_hold":0,"l_w1":1,"l_r1":1,"l_w2":1,"l_tn2":0,"l_fn2":16,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":50,"l_pwm":0,"l_pwms":1,"l_plfo":0,"l_penv":0,"l_pdst":1,"l_hpf":0,"l_cut":50,"l_res":10,"l_slope":0,"l_fenv":16,"l_fenvs":0,"l_flfo":0,"l_fkbd":50,"l_vlev":80,"l_vlfo":0,"l_e1a":60,"l_e1d":65,"l_e1s":70,"l_e1r":60,"l_e1kf":0,"l_e1pol":0,"l_e2a":52,"l_e2d":60,"l_e2s":90,"l_e2r":62,"l_e2kf":0,"l_lfow":0,"l_lfor":55,"l_lfod":0,"l_glide":0,"l_velf":0,"l_vela":20,"l_tr":0,"l_hold":0,"kmode":0,"assign":2,"split":60,"udet":30,"bal":50,"age":45,"spread":60,"vol":61,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Glass Air","s":{"u_w1":1,"u_r1":1,"u_w2":2,"u_tn2":12,"u_fn2":20,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":45,"u_pwm":50,"u_pwms":1,"u_plfo":0,"u_penv":0,"u_pdst":1,"u_hpf":45,"u_cut":60,"u_res":25,"u_slope":1,"u_fenv":10,"u_fenvs":0,"u_flfo":0,"u_fkbd":60,"u_vlev":80,"u_vlfo":0,"u_e1a":70,"u_e1d":70,"u_e1s":60,"u_e1r":70,"u_e1kf":0,"u_e1pol":0,"u_e2a":60,"u_e2d":60,"u_e2s":100,"u_e2r":72,"u_e2kf":0,"u_lfow":0,"u_lfor":55,"u_lfod":0,"u_glide":0,"u_velf":0,"u_vela":15,"u_tr":0,"u_hold":0,"l_w1":1,"l_r1":1,"l_w2":2,"l_tn2":12,"l_fn2":20,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":45,"l_pwm":50,"l_pwms":1,"l_plfo":0,"l_penv":0,"l_pdst":1,"l_hpf":45,"l_cut":60,"l_res":25,"l_slope":1,"l_fenv":10,"l_fenvs":0,"l_flfo":0,"l_fkbd":60,"l_vlev":80,"l_vlfo":0,"l_e1a":70,"l_e1d":70,"l_e1s":60,"l_e1r":70,"l_e1kf":0,"l_e1pol":0,"l_e2a":60,"l_e2d":60,"l_e2s":100,"l_e2r":72,"l_e2kf":0,"l_lfow":0,"l_lfor":55,"l_lfod":0,"l_glide":0,"l_velf":0,"l_vela":15,"l_tr":0,"l_hold":0,"kmode":0,"assign":2,"split":60,"udet":30,"bal":50,"age":50,"spread":80,"vol":51,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Slow Tide","s":{"u_w1":1,"u_r1":1,"u_w2":1,"u_tn2":0,"u_fn2":-18,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":50,"u_pwm":0,"u_pwms":1,"u_plfo":0,"u_penv":0,"u_pdst":1,"u_hpf":0,"u_cut":44,"u_res":38,"u_slope":0,"u_fenv":5,"u_fenvs":0,"u_flfo":32,"u_fkbd":40,"u_vlev":80,"u_vlfo":0,"u_e1a":0,"u_e1d":45,"u_e1s":40,"u_e1r":30,"u_e1kf":0,"u_e1pol":0,"u_e2a":62,"u_e2d":50,"u_e2s":100,"u_e2r":70,"u_e2kf":0,"u_lfow":0,"u_lfor":20,"u_lfod":0,"u_glide":0,"u_velf":0,"u_vela":10,"u_tr":0,"u_hold":0,"l_w1":1,"l_r1":1,"l_w2":1,"l_tn2":0,"l_fn2":-18,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":50,"l_pwm":0,"l_pwms":1,"l_plfo":0,"l_penv":0,"l_pdst":1,"l_hpf":0,"l_cut":44,"l_res":38,"l_slope":0,"l_fenv":5,"l_fenvs":0,"l_flfo":32,"l_fkbd":40,"l_vlev":80,"l_vlfo":0,"l_e1a":0,"l_e1d":45,"l_e1s":40,"l_e1r":30,"l_e1kf":0,"l_e1pol":0,"l_e2a":62,"l_e2d":50,"l_e2s":100,"l_e2r":70,"l_e2kf":0,"l_lfow":0,"l_lfor":20,"l_lfod":0,"l_glide":0,"l_velf":0,"l_vela":10,"l_tr":0,"l_hold":0,"kmode":0,"assign":2,"split":60,"udet":30,"bal":50,"age":55,"spread":70,"vol":62,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Hollow Night","s":{"u_w1":0,"u_r1":1,"u_w2":0,"u_tn2":12,"u_fn2":8,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":40,"u_pwm":0,"u_pwms":1,"u_plfo":7,"u_penv":0,"u_pdst":1,"u_hpf":0,"u_cut":62,"u_res":5,"u_slope":0,"u_fenv":0,"u_fenvs":0,"u_flfo":0,"u_fkbd":50,"u_vlev":80,"u_vlfo":0,"u_e1a":0,"u_e1d":45,"u_e1s":40,"u_e1r":30,"u_e1kf":0,"u_e1pol":0,"u_e2a":58,"u_e2d":50,"u_e2s":100,"u_e2r":68,"u_e2kf":0,"u_lfow":0,"u_lfor":62,"u_lfod":55,"u_glide":0,"u_velf":0,"u_vela":25,"u_tr":0,"u_hold":0,"l_w1":0,"l_r1":1,"l_w2":0,"l_tn2":12,"l_fn2":8,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":40,"l_pwm":0,"l_pwms":1,"l_plfo":7,"l_penv":0,"l_pdst":1,"l_hpf":0,"l_cut":62,"l_res":5,"l_slope":0,"l_fenv":0,"l_fenvs":0,"l_flfo":0,"l_fkbd":50,"l_vlev":80,"l_vlfo":0,"l_e1a":0,"l_e1d":45,"l_e1s":40,"l_e1r":30,"l_e1kf":0,"l_e1pol":0,"l_e2a":58,"l_e2d":50,"l_e2s":100,"l_e2r":68,"l_e2kf":0,"l_lfow":0,"l_lfor":62,"l_lfod":55,"l_glide":0,"l_velf":0,"l_vela":25,"l_tr":0,"l_hold":0,"kmode":0,"assign":2,"split":60,"udet":30,"bal":50,"age":40,"spread":50,"vol":54.5,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"PWM Strings","s":{"u_w1":2,"u_r1":1,"u_w2":2,"u_tn2":12,"u_fn2":20,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":42,"u_pwm":75,"u_pwms":2,"u_plfo":0,"u_penv":0,"u_pdst":1,"u_hpf":20,"u_cut":62,"u_res":5,"u_slope":0,"u_fenv":8,"u_fenvs":0,"u_flfo":0,"u_fkbd":60,"u_vlev":80,"u_vlfo":0,"u_e1a":0,"u_e1d":45,"u_e1s":40,"u_e1r":30,"u_e1kf":0,"u_e1pol":0,"u_e2a":58,"u_e2d":50,"u_e2s":100,"u_e2r":60,"u_e2kf":0,"u_lfow":0,"u_lfor":52,"u_lfod":0,"u_glide":0,"u_velf":0,"u_vela":20,"u_tr":0,"u_hold":0,"l_w1":2,"l_r1":1,"l_w2":2,"l_tn2":12,"l_fn2":20,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":42,"l_pwm":75,"l_pwms":2,"l_plfo":0,"l_penv":0,"l_pdst":1,"l_hpf":20,"l_cut":62,"l_res":5,"l_slope":0,"l_fenv":8,"l_fenvs":0,"l_flfo":0,"l_fkbd":60,"l_vlev":80,"l_vlfo":0,"l_e1a":0,"l_e1d":45,"l_e1s":40,"l_e1r":30,"l_e1kf":0,"l_e1pol":0,"l_e2a":58,"l_e2d":50,"l_e2s":100,"l_e2r":60,"l_e2kf":0,"l_lfow":0,"l_lfor":52,"l_lfod":0,"l_glide":0,"l_velf":0,"l_vela":20,"l_tr":0,"l_hold":0,"kmode":0,"assign":2,"split":60,"udet":30,"bal":50,"age":50,"spread":70,"vol":46.5,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Slow Section","s":{"u_w1":1,"u_r1":1,"u_w2":1,"u_tn2":0,"u_fn2":22,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":50,"u_pwm":0,"u_pwms":1,"u_plfo":10,"u_penv":0,"u_pdst":1,"u_hpf":25,"u_cut":56,"u_res":8,"u_slope":0,"u_fenv":12,"u_fenvs":0,"u_flfo":0,"u_fkbd":55,"u_vlev":80,"u_vlfo":0,"u_e1a":68,"u_e1d":70,"u_e1s":80,"u_e1r":60,"u_e1kf":0,"u_e1pol":0,"u_e2a":64,"u_e2d":50,"u_e2s":100,"u_e2r":64,"u_e2kf":0,"u_lfow":0,"u_lfor":64,"u_lfod":60,"u_glide":0,"u_velf":0,"u_vela":25,"u_tr":0,"u_hold":0,"l_w1":1,"l_r1":1,"l_w2":1,"l_tn2":0,"l_fn2":22,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":50,"l_pwm":0,"l_pwms":1,"l_plfo":10,"l_penv":0,"l_pdst":1,"l_hpf":25,"l_cut":56,"l_res":8,"l_slope":0,"l_fenv":12,"l_fenvs":0,"l_flfo":0,"l_fkbd":55,"l_vlev":80,"l_vlfo":0,"l_e1a":68,"l_e1d":70,"l_e1s":80,"l_e1r":60,"l_e1kf":0,"l_e1pol":0,"l_e2a":64,"l_e2d":50,"l_e2s":100,"l_e2r":64,"l_e2kf":0,"l_lfow":0,"l_lfor":64,"l_lfod":60,"l_glide":0,"l_velf":0,"l_vela":25,"l_tr":0,"l_hold":0,"kmode":0,"assign":2,"split":60,"udet":30,"bal":50,"age":55,"spread":70,"vol":56.5,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Dark Velvet","s":{"u_w1":1,"u_r1":1,"u_w2":1,"u_tn2":-12,"u_fn2":14,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":45,"u_pwm":0,"u_pwms":1,"u_plfo":0,"u_penv":0,"u_pdst":1,"u_hpf":0,"u_cut":42,"u_res":12,"u_slope":0,"u_fenv":8,"u_fenvs":0,"u_flfo":0,"u_fkbd":35,"u_vlev":80,"u_vlfo":0,"u_e1a":65,"u_e1d":70,"u_e1s":80,"u_e1r":60,"u_e1kf":0,"u_e1pol":0,"u_e2a":56,"u_e2d":50,"u_e2s":100,"u_e2r":66,"u_e2kf":0,"u_lfow":0,"u_lfor":55,"u_lfod":0,"u_glide":0,"u_velf":0,"u_vela":15,"u_tr":0,"u_hold":0,"l_w1":1,"l_r1":1,"l_w2":1,"l_tn2":-12,"l_fn2":14,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":45,"l_pwm":0,"l_pwms":1,"l_plfo":0,"l_penv":0,"l_pdst":1,"l_hpf":0,"l_cut":42,"l_res":12,"l_slope":0,"l_fenv":8,"l_fenvs":0,"l_flfo":0,"l_fkbd":35,"l_vlev":80,"l_vlfo":0,"l_e1a":65,"l_e1d":70,"l_e1s":80,"l_e1r":60,"l_e1kf":0,"l_e1pol":0,"l_e2a":56,"l_e2d":50,"l_e2s":100,"l_e2r":66,"l_e2kf":0,"l_lfow":0,"l_lfor":55,"l_lfod":0,"l_glide":0,"l_velf":0,"l_vela":15,"l_tr":0,"l_hold":0,"kmode":0,"assign":2,"split":60,"udet":30,"bal":50,"age":50,"spread":60,"vol":62.5,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Long Sweep","s":{"u_w1":1,"u_r1":1,"u_w2":2,"u_tn2":0,"u_fn2":15,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":50,"u_pwm":40,"u_pwms":1,"u_plfo":0,"u_penv":0,"u_pdst":1,"u_hpf":0,"u_cut":30,"u_res":48,"u_slope":0,"u_fenv":42,"u_fenvs":0,"u_flfo":0,"u_fkbd":40,"u_vlev":80,"u_vlfo":0,"u_e1a":82,"u_e1d":82,"u_e1s":20,"u_e1r":70,"u_e1kf":0,"u_e1pol":0,"u_e2a":50,"u_e2d":50,"u_e2s":100,"u_e2r":70,"u_e2kf":0,"u_lfow":0,"u_lfor":55,"u_lfod":0,"u_glide":0,"u_velf":0,"u_vela":10,"u_tr":0,"u_hold":0,"l_w1":1,"l_r1":1,"l_w2":2,"l_tn2":0,"l_fn2":15,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":50,"l_pwm":40,"l_pwms":1,"l_plfo":0,"l_penv":0,"l_pdst":1,"l_hpf":0,"l_cut":30,"l_res":48,"l_slope":0,"l_fenv":42,"l_fenvs":0,"l_flfo":0,"l_fkbd":40,"l_vlev":80,"l_vlfo":0,"l_e1a":82,"l_e1d":82,"l_e1s":20,"l_e1r":70,"l_e1kf":0,"l_e1pol":0,"l_e2a":50,"l_e2d":50,"l_e2s":100,"l_e2r":70,"l_e2kf":0,"l_lfow":0,"l_lfor":55,"l_lfod":0,"l_glide":0,"l_velf":0,"l_vela":10,"l_tr":0,"l_hold":0,"kmode":0,"assign":2,"split":60,"udet":30,"bal":50,"age":50,"spread":70,"vol":54,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Choir Hall","s":{"u_w1":3,"u_r1":1,"u_w2":2,"u_tn2":0,"u_fn2":10,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":50,"u_pwm":30,"u_pwms":1,"u_plfo":8,"u_penv":0,"u_pdst":1,"u_hpf":38,"u_cut":53,"u_res":55,"u_slope":1,"u_fenv":4,"u_fenvs":0,"u_flfo":0,"u_fkbd":30,"u_vlev":80,"u_vlfo":0,"u_e1a":0,"u_e1d":45,"u_e1s":40,"u_e1r":30,"u_e1kf":0,"u_e1pol":0,"u_e2a":60,"u_e2d":50,"u_e2s":100,"u_e2r":66,"u_e2kf":0,"u_lfow":0,"u_lfor":66,"u_lfod":60,"u_glide":0,"u_velf":0,"u_vela":20,"u_tr":0,"u_hold":0,"l_w1":3,"l_r1":1,"l_w2":2,"l_tn2":0,"l_fn2":10,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":50,"l_pwm":30,"l_pwms":1,"l_plfo":8,"l_penv":0,"l_pdst":1,"l_hpf":38,"l_cut":53,"l_res":55,"l_slope":1,"l_fenv":4,"l_fenvs":0,"l_flfo":0,"l_fkbd":30,"l_vlev":80,"l_vlfo":0,"l_e1a":0,"l_e1d":45,"l_e1s":40,"l_e1r":30,"l_e1kf":0,"l_e1pol":0,"l_e2a":60,"l_e2d":50,"l_e2s":100,"l_e2r":66,"l_e2kf":0,"l_lfow":0,"l_lfor":66,"l_lfod":60,"l_glide":0,"l_velf":0,"l_vela":20,"l_tr":0,"l_hold":0,"kmode":0,"assign":2,"split":60,"udet":30,"bal":50,"age":60,"spread":70,"vol":48,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Bright Ensemble","s":{"u_w1":1,"u_r1":1,"u_w2":2,"u_tn2":12,"u_fn2":14,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":55,"u_pwm":80,"u_pwms":2,"u_plfo":0,"u_penv":0,"u_pdst":1,"u_hpf":40,"u_cut":70,"u_res":5,"u_slope":1,"u_fenv":5,"u_fenvs":0,"u_flfo":0,"u_fkbd":60,"u_vlev":80,"u_vlfo":0,"u_e1a":0,"u_e1d":45,"u_e1s":40,"u_e1r":30,"u_e1kf":0,"u_e1pol":0,"u_e2a":50,"u_e2d":50,"u_e2s":100,"u_e2r":56,"u_e2kf":0,"u_lfow":0,"u_lfor":62,"u_lfod":0,"u_glide":0,"u_velf":0,"u_vela":25,"u_tr":0,"u_hold":0,"l_w1":1,"l_r1":1,"l_w2":2,"l_tn2":12,"l_fn2":14,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":55,"l_pwm":80,"l_pwms":2,"l_plfo":0,"l_penv":0,"l_pdst":1,"l_hpf":40,"l_cut":70,"l_res":5,"l_slope":1,"l_fenv":5,"l_fenvs":0,"l_flfo":0,"l_fkbd":60,"l_vlev":80,"l_vlfo":0,"l_e1a":0,"l_e1d":45,"l_e1s":40,"l_e1r":30,"l_e1kf":0,"l_e1pol":0,"l_e2a":50,"l_e2d":50,"l_e2s":100,"l_e2r":56,"l_e2kf":0,"l_lfow":0,"l_lfor":62,"l_lfod":0,"l_glide":0,"l_velf":0,"l_vela":25,"l_tr":0,"l_hold":0,"kmode":0,"assign":2,"split":60,"udet":30,"bal":50,"age":50,"spread":80,"vol":48.5,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Low Bows","s":{"u_w1":1,"u_r1":0,"u_w2":1,"u_tn2":12,"u_fn2":18,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":40,"u_pwm":0,"u_pwms":1,"u_plfo":7,"u_penv":0,"u_pdst":1,"u_hpf":10,"u_cut":48,"u_res":10,"u_slope":0,"u_fenv":14,"u_fenvs":0,"u_flfo":0,"u_fkbd":50,"u_vlev":80,"u_vlfo":0,"u_e1a":62,"u_e1d":70,"u_e1s":70,"u_e1r":55,"u_e1kf":0,"u_e1pol":0,"u_e2a":56,"u_e2d":50,"u_e2s":100,"u_e2r":58,"u_e2kf":0,"u_lfow":0,"u_lfor":62,"u_lfod":55,"u_glide":0,"u_velf":0,"u_vela":30,"u_tr":0,"u_hold":0,"l_w1":1,"l_r1":0,"l_w2":1,"l_tn2":12,"l_fn2":18,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":40,"l_pwm":0,"l_pwms":1,"l_plfo":7,"l_penv":0,"l_pdst":1,"l_hpf":10,"l_cut":48,"l_res":10,"l_slope":0,"l_fenv":14,"l_fenvs":0,"l_flfo":0,"l_fkbd":50,"l_vlev":80,"l_vlfo":0,"l_e1a":62,"l_e1d":70,"l_e1s":70,"l_e1r":55,"l_e1kf":0,"l_e1pol":0,"l_e2a":56,"l_e2d":50,"l_e2s":100,"l_e2r":58,"l_e2kf":0,"l_lfow":0,"l_lfor":62,"l_lfod":55,"l_glide":0,"l_velf":0,"l_vela":30,"l_tr":0,"l_hold":0,"kmode":0,"assign":2,"split":60,"udet":30,"bal":50,"age":50,"spread":50,"vol":61.5,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}}]},{"name":"Brass & Keys","presets":[{"n":"Big Brass","s":{"u_w1":1,"u_r1":1,"u_w2":1,"u_tn2":0,"u_fn2":10,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":50,"u_pwm":0,"u_pwms":1,"u_plfo":0,"u_penv":0,"u_pdst":1,"u_hpf":0,"u_cut":34,"u_res":8,"u_slope":0,"u_fenv":50,"u_fenvs":0,"u_flfo":0,"u_fkbd":40,"u_vlev":80,"u_vlfo":0,"u_e1a":30,"u_e1d":50,"u_e1s":55,"u_e1r":35,"u_e1kf":0,"u_e1pol":0,"u_e2a":14,"u_e2d":50,"u_e2s":90,"u_e2r":35,"u_e2kf":0,"u_lfow":0,"u_lfor":55,"u_lfod":0,"u_glide":0,"u_velf":45,"u_vela":50,"u_tr":0,"u_hold":0,"l_w1":1,"l_r1":1,"l_w2":1,"l_tn2":0,"l_fn2":10,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":50,"l_pwm":0,"l_pwms":1,"l_plfo":0,"l_penv":0,"l_pdst":1,"l_hpf":0,"l_cut":34,"l_res":8,"l_slope":0,"l_fenv":50,"l_fenvs":0,"l_flfo":0,"l_fkbd":40,"l_vlev":80,"l_vlfo":0,"l_e1a":30,"l_e1d":50,"l_e1s":55,"l_e1r":35,"l_e1kf":0,"l_e1pol":0,"l_e2a":14,"l_e2d":50,"l_e2s":90,"l_e2r":35,"l_e2kf":0,"l_lfow":0,"l_lfor":55,"l_lfod":0,"l_glide":0,"l_velf":45,"l_vela":50,"l_tr":0,"l_hold":0,"kmode":0,"assign":2,"split":60,"udet":30,"bal":50,"age":40,"spread":40,"vol":59.5,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Stab Section","s":{"u_w1":1,"u_r1":1,"u_w2":2,"u_tn2":0,"u_fn2":12,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":50,"u_pwm":30,"u_pwms":1,"u_plfo":0,"u_penv":0,"u_pdst":1,"u_hpf":0,"u_cut":36,"u_res":15,"u_slope":0,"u_fenv":58,"u_fenvs":0,"u_flfo":0,"u_fkbd":40,"u_vlev":80,"u_vlfo":0,"u_e1a":12,"u_e1d":46,"u_e1s":20,"u_e1r":30,"u_e1kf":0,"u_e1pol":0,"u_e2a":0,"u_e2d":55,"u_e2s":60,"u_e2r":30,"u_e2kf":0,"u_lfow":0,"u_lfor":55,"u_lfod":0,"u_glide":0,"u_velf":40,"u_vela":50,"u_tr":0,"u_hold":0,"l_w1":1,"l_r1":1,"l_w2":2,"l_tn2":0,"l_fn2":12,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":50,"l_pwm":30,"l_pwms":1,"l_plfo":0,"l_penv":0,"l_pdst":1,"l_hpf":0,"l_cut":36,"l_res":15,"l_slope":0,"l_fenv":58,"l_fenvs":0,"l_flfo":0,"l_fkbd":40,"l_vlev":80,"l_vlfo":0,"l_e1a":12,"l_e1d":46,"l_e1s":20,"l_e1r":30,"l_e1kf":0,"l_e1pol":0,"l_e2a":0,"l_e2d":55,"l_e2s":60,"l_e2r":30,"l_e2kf":0,"l_lfow":0,"l_lfor":55,"l_lfod":0,"l_glide":0,"l_velf":40,"l_vela":50,"l_tr":0,"l_hold":0,"kmode":0,"assign":2,"split":60,"udet":30,"bal":50,"age":35,"spread":40,"vol":64.5,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Fifth Horns","s":{"u_w1":1,"u_r1":1,"u_w2":1,"u_tn2":7,"u_fn2":4,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":42,"u_pwm":0,"u_pwms":1,"u_plfo":0,"u_penv":0,"u_pdst":1,"u_hpf":0,"u_cut":38,"u_res":5,"u_slope":0,"u_fenv":36,"u_fenvs":0,"u_flfo":0,"u_fkbd":50,"u_vlev":80,"u_vlfo":0,"u_e1a":52,"u_e1d":60,"u_e1s":70,"u_e1r":45,"u_e1kf":0,"u_e1pol":0,"u_e2a":40,"u_e2d":50,"u_e2s":100,"u_e2r":45,"u_e2kf":0,"u_lfow":0,"u_lfor":55,"u_lfod":0,"u_glide":0,"u_velf":30,"u_vela":40,"u_tr":0,"u_hold":0,"l_w1":1,"l_r1":1,"l_w2":1,"l_tn2":7,"l_fn2":4,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":42,"l_pwm":0,"l_pwms":1,"l_plfo":0,"l_penv":0,"l_pdst":1,"l_hpf":0,"l_cut":38,"l_res":5,"l_slope":0,"l_fenv":36,"l_fenvs":0,"l_flfo":0,"l_fkbd":50,"l_vlev":80,"l_vlfo":0,"l_e1a":52,"l_e1d":60,"l_e1s":70,"l_e1r":45,"l_e1kf":0,"l_e1pol":0,"l_e2a":40,"l_e2d":50,"l_e2s":100,"l_e2r":45,"l_e2kf":0,"l_lfow":0,"l_lfor":55,"l_lfod":0,"l_glide":0,"l_velf":30,"l_vela":40,"l_tr":0,"l_hold":0,"kmode":0,"assign":2,"split":60,"udet":30,"bal":50,"age":40,"spread":30,"vol":71.5,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Pluck Arp","s":{"u_w1":2,"u_r1":1,"u_w2":1,"u_tn2":12,"u_fn2":8,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":35,"u_pwm":40,"u_pwms":1,"u_plfo":0,"u_penv":0,"u_pdst":1,"u_hpf":0,"u_cut":30,"u_res":30,"u_slope":0,"u_fenv":50,"u_fenvs":0,"u_flfo":0,"u_fkbd":60,"u_vlev":80,"u_vlfo":0,"u_e1a":0,"u_e1d":44,"u_e1s":0,"u_e1r":44,"u_e1kf":0,"u_e1pol":0,"u_e2a":0,"u_e2d":56,"u_e2s":0,"u_e2r":52,"u_e2kf":0,"u_lfow":0,"u_lfor":55,"u_lfod":0,"u_glide":0,"u_velf":40,"u_vela":40,"u_tr":0,"u_hold":0,"l_w1":2,"l_r1":1,"l_w2":1,"l_tn2":12,"l_fn2":8,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":35,"l_pwm":40,"l_pwms":1,"l_plfo":0,"l_penv":0,"l_pdst":1,"l_hpf":0,"l_cut":30,"l_res":30,"l_slope":0,"l_fenv":50,"l_fenvs":0,"l_flfo":0,"l_fkbd":60,"l_vlev":80,"l_vlfo":0,"l_e1a":0,"l_e1d":44,"l_e1s":0,"l_e1r":44,"l_e1kf":0,"l_e1pol":0,"l_e2a":0,"l_e2d":56,"l_e2s":0,"l_e2r":52,"l_e2kf":0,"l_lfow":0,"l_lfor":55,"l_lfod":0,"l_glide":0,"l_velf":40,"l_vela":40,"l_tr":0,"l_hold":0,"kmode":0,"assign":2,"split":60,"udet":30,"bal":50,"age":35,"spread":60,"vol":100,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Cross Bells","s":{"u_w1":0,"u_r1":1,"u_w2":0,"u_tn2":19,"u_fn2":30,"u_low2":0,"u_sync":0,"u_xmod":45,"u_vmix":25,"u_pwm":0,"u_pwms":1,"u_plfo":0,"u_penv":0,"u_pdst":1,"u_hpf":0,"u_cut":70,"u_res":5,"u_slope":0,"u_fenv":20,"u_fenvs":0,"u_flfo":0,"u_fkbd":60,"u_vlev":80,"u_vlfo":0,"u_e1a":0,"u_e1d":60,"u_e1s":0,"u_e1r":60,"u_e1kf":0,"u_e1pol":0,"u_e2a":0,"u_e2d":70,"u_e2s":0,"u_e2r":66,"u_e2kf":0,"u_lfow":0,"u_lfor":55,"u_lfod":0,"u_glide":0,"u_velf":30,"u_vela":50,"u_tr":0,"u_hold":0,"l_w1":0,"l_r1":1,"l_w2":0,"l_tn2":19,"l_fn2":30,"l_low2":0,"l_sync":0,"l_xmod":45,"l_vmix":25,"l_pwm":0,"l_pwms":1,"l_plfo":0,"l_penv":0,"l_pdst":1,"l_hpf":0,"l_cut":70,"l_res":5,"l_slope":0,"l_fenv":20,"l_fenvs":0,"l_flfo":0,"l_fkbd":60,"l_vlev":80,"l_vlfo":0,"l_e1a":0,"l_e1d":60,"l_e1s":0,"l_e1r":60,"l_e1kf":0,"l_e1pol":0,"l_e2a":0,"l_e2d":70,"l_e2s":0,"l_e2r":66,"l_e2kf":0,"l_lfow":0,"l_lfor":55,"l_lfod":0,"l_glide":0,"l_velf":30,"l_vela":50,"l_tr":0,"l_hold":0,"kmode":0,"assign":2,"split":60,"udet":30,"bal":50,"age":30,"spread":60,"vol":100,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Soft Keys","s":{"u_w1":0,"u_r1":1,"u_w2":2,"u_tn2":0,"u_fn2":5,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":30,"u_pwm":15,"u_pwms":1,"u_plfo":0,"u_penv":0,"u_pdst":1,"u_hpf":0,"u_cut":42,"u_res":10,"u_slope":0,"u_fenv":30,"u_fenvs":0,"u_flfo":0,"u_fkbd":70,"u_vlev":80,"u_vlfo":0,"u_e1a":0,"u_e1d":58,"u_e1s":10,"u_e1r":50,"u_e1kf":0,"u_e1pol":0,"u_e2a":0,"u_e2d":70,"u_e2s":20,"u_e2r":50,"u_e2kf":0,"u_lfow":0,"u_lfor":55,"u_lfod":0,"u_glide":0,"u_velf":60,"u_vela":55,"u_tr":0,"u_hold":0,"l_w1":0,"l_r1":1,"l_w2":2,"l_tn2":0,"l_fn2":5,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":30,"l_pwm":15,"l_pwms":1,"l_plfo":0,"l_penv":0,"l_pdst":1,"l_hpf":0,"l_cut":42,"l_res":10,"l_slope":0,"l_fenv":30,"l_fenvs":0,"l_flfo":0,"l_fkbd":70,"l_vlev":80,"l_vlfo":0,"l_e1a":0,"l_e1d":58,"l_e1s":10,"l_e1r":50,"l_e1kf":0,"l_e1pol":0,"l_e2a":0,"l_e2d":70,"l_e2s":20,"l_e2r":50,"l_e2kf":0,"l_lfow":0,"l_lfor":55,"l_lfod":0,"l_glide":0,"l_velf":60,"l_vela":55,"l_tr":0,"l_hold":0,"kmode":0,"assign":2,"split":60,"udet":30,"bal":50,"age":30,"spread":40,"vol":100,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Mellow Horn","s":{"u_w1":0,"u_r1":1,"u_w2":1,"u_tn2":0,"u_fn2":5,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":60,"u_pwm":0,"u_pwms":1,"u_plfo":6,"u_penv":0,"u_pdst":1,"u_hpf":0,"u_cut":36,"u_res":5,"u_slope":0,"u_fenv":26,"u_fenvs":0,"u_flfo":0,"u_fkbd":55,"u_vlev":80,"u_vlfo":0,"u_e1a":42,"u_e1d":60,"u_e1s":60,"u_e1r":40,"u_e1kf":0,"u_e1pol":0,"u_e2a":30,"u_e2d":50,"u_e2s":100,"u_e2r":40,"u_e2kf":0,"u_lfow":0,"u_lfor":66,"u_lfod":60,"u_glide":0,"u_velf":40,"u_vela":45,"u_tr":0,"u_hold":0,"l_w1":0,"l_r1":1,"l_w2":1,"l_tn2":0,"l_fn2":5,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":60,"l_pwm":0,"l_pwms":1,"l_plfo":6,"l_penv":0,"l_pdst":1,"l_hpf":0,"l_cut":36,"l_res":5,"l_slope":0,"l_fenv":26,"l_fenvs":0,"l_flfo":0,"l_fkbd":55,"l_vlev":80,"l_vlfo":0,"l_e1a":42,"l_e1d":60,"l_e1s":60,"l_e1r":40,"l_e1kf":0,"l_e1pol":0,"l_e2a":30,"l_e2d":50,"l_e2s":100,"l_e2r":40,"l_e2kf":0,"l_lfow":0,"l_lfor":66,"l_lfod":60,"l_glide":0,"l_velf":40,"l_vela":45,"l_tr":0,"l_hold":0,"kmode":0,"assign":3,"split":60,"udet":30,"bal":50,"age":35,"spread":30,"vol":90,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Fanfare","s":{"u_w1":1,"u_r1":1,"u_w2":2,"u_tn2":12,"u_fn2":8,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":40,"u_pwm":20,"u_pwms":1,"u_plfo":0,"u_penv":0,"u_pdst":1,"u_hpf":0,"u_cut":40,"u_res":30,"u_slope":0,"u_fenv":52,"u_fenvs":0,"u_flfo":0,"u_fkbd":50,"u_vlev":80,"u_vlfo":0,"u_e1a":22,"u_e1d":48,"u_e1s":50,"u_e1r":30,"u_e1kf":0,"u_e1pol":0,"u_e2a":6,"u_e2d":50,"u_e2s":100,"u_e2r":30,"u_e2kf":0,"u_lfow":0,"u_lfor":55,"u_lfod":0,"u_glide":0,"u_velf":45,"u_vela":50,"u_tr":0,"u_hold":0,"l_w1":1,"l_r1":1,"l_w2":2,"l_tn2":12,"l_fn2":8,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":40,"l_pwm":20,"l_pwms":1,"l_plfo":0,"l_penv":0,"l_pdst":1,"l_hpf":0,"l_cut":40,"l_res":30,"l_slope":0,"l_fenv":52,"l_fenvs":0,"l_flfo":0,"l_fkbd":50,"l_vlev":80,"l_vlfo":0,"l_e1a":22,"l_e1d":48,"l_e1s":50,"l_e1r":30,"l_e1kf":0,"l_e1pol":0,"l_e2a":6,"l_e2d":50,"l_e2s":100,"l_e2r":30,"l_e2kf":0,"l_lfow":0,"l_lfor":55,"l_lfod":0,"l_glide":0,"l_velf":45,"l_vela":50,"l_tr":0,"l_hold":0,"kmode":0,"assign":2,"split":60,"udet":30,"bal":50,"age":35,"spread":50,"vol":56.5,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Clav Bite","s":{"u_w1":2,"u_r1":1,"u_w2":2,"u_tn2":12,"u_fn2":4,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":30,"u_pwm":70,"u_pwms":1,"u_plfo":0,"u_penv":0,"u_pdst":1,"u_hpf":22,"u_cut":44,"u_res":40,"u_slope":1,"u_fenv":50,"u_fenvs":0,"u_flfo":0,"u_fkbd":70,"u_vlev":100,"u_vlfo":0,"u_e1a":0,"u_e1d":42,"u_e1s":15,"u_e1r":30,"u_e1kf":0,"u_e1pol":0,"u_e2a":0,"u_e2d":60,"u_e2s":30,"u_e2r":30,"u_e2kf":0,"u_lfow":0,"u_lfor":55,"u_lfod":0,"u_glide":0,"u_velf":50,"u_vela":50,"u_tr":0,"u_hold":0,"l_w1":2,"l_r1":1,"l_w2":2,"l_tn2":12,"l_fn2":4,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":30,"l_pwm":70,"l_pwms":1,"l_plfo":0,"l_penv":0,"l_pdst":1,"l_hpf":22,"l_cut":44,"l_res":40,"l_slope":1,"l_fenv":50,"l_fenvs":0,"l_flfo":0,"l_fkbd":70,"l_vlev":100,"l_vlfo":0,"l_e1a":0,"l_e1d":42,"l_e1s":15,"l_e1r":30,"l_e1kf":0,"l_e1pol":0,"l_e2a":0,"l_e2d":60,"l_e2s":30,"l_e2r":30,"l_e2kf":0,"l_lfow":0,"l_lfor":55,"l_lfod":0,"l_glide":0,"l_velf":50,"l_vela":50,"l_tr":0,"l_hold":0,"kmode":0,"assign":3,"split":60,"udet":30,"bal":50,"age":30,"spread":30,"vol":90.5,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Tone Organ","s":{"u_w1":3,"u_r1":1,"u_w2":0,"u_tn2":12,"u_fn2":0,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":45,"u_pwm":0,"u_pwms":1,"u_plfo":7,"u_penv":0,"u_pdst":1,"u_hpf":0,"u_cut":60,"u_res":0,"u_slope":0,"u_fenv":0,"u_fenvs":0,"u_flfo":0,"u_fkbd":40,"u_vlev":80,"u_vlfo":0,"u_e1a":0,"u_e1d":45,"u_e1s":40,"u_e1r":30,"u_e1kf":0,"u_e1pol":0,"u_e2a":2,"u_e2d":50,"u_e2s":100,"u_e2r":16,"u_e2kf":0,"u_lfow":0,"u_lfor":74,"u_lfod":0,"u_glide":0,"u_velf":0,"u_vela":0,"u_tr":0,"u_hold":0,"l_w1":3,"l_r1":1,"l_w2":0,"l_tn2":12,"l_fn2":0,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":45,"l_pwm":0,"l_pwms":1,"l_plfo":7,"l_penv":0,"l_pdst":1,"l_hpf":0,"l_cut":60,"l_res":0,"l_slope":0,"l_fenv":0,"l_fenvs":0,"l_flfo":0,"l_fkbd":40,"l_vlev":80,"l_vlfo":0,"l_e1a":0,"l_e1d":45,"l_e1s":40,"l_e1r":30,"l_e1kf":0,"l_e1pol":0,"l_e2a":2,"l_e2d":50,"l_e2s":100,"l_e2r":16,"l_e2kf":0,"l_lfow":0,"l_lfor":74,"l_lfod":0,"l_glide":0,"l_velf":0,"l_vela":0,"l_tr":0,"l_hold":0,"kmode":0,"assign":2,"split":60,"udet":30,"bal":50,"age":25,"spread":40,"vol":46.5,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Glass Harp","s":{"u_w1":0,"u_r1":1,"u_w2":0,"u_tn2":24,"u_fn2":10,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":30,"u_pwm":0,"u_pwms":1,"u_plfo":0,"u_penv":0,"u_pdst":1,"u_hpf":0,"u_cut":72,"u_res":0,"u_slope":0,"u_fenv":0,"u_fenvs":0,"u_flfo":0,"u_fkbd":60,"u_vlev":80,"u_vlfo":12,"u_e1a":0,"u_e1d":45,"u_e1s":40,"u_e1r":30,"u_e1kf":0,"u_e1pol":0,"u_e2a":36,"u_e2d":74,"u_e2s":30,"u_e2r":72,"u_e2kf":0,"u_lfow":0,"u_lfor":68,"u_lfod":0,"u_glide":0,"u_velf":0,"u_vela":40,"u_tr":0,"u_hold":0,"l_w1":0,"l_r1":1,"l_w2":0,"l_tn2":24,"l_fn2":10,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":30,"l_pwm":0,"l_pwms":1,"l_plfo":0,"l_penv":0,"l_pdst":1,"l_hpf":0,"l_cut":72,"l_res":0,"l_slope":0,"l_fenv":0,"l_fenvs":0,"l_flfo":0,"l_fkbd":60,"l_vlev":80,"l_vlfo":12,"l_e1a":0,"l_e1d":45,"l_e1s":40,"l_e1r":30,"l_e1kf":0,"l_e1pol":0,"l_e2a":36,"l_e2d":74,"l_e2s":30,"l_e2r":72,"l_e2kf":0,"l_lfow":0,"l_lfor":68,"l_lfod":0,"l_glide":0,"l_velf":0,"l_vela":40,"l_tr":0,"l_hold":0,"kmode":0,"assign":2,"split":60,"udet":30,"bal":50,"age":40,"spread":70,"vol":94.5,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}}]},{"name":"Bass & Lead","presets":[{"n":"Round Bass","s":{"u_w1":1,"u_r1":1,"u_w2":2,"u_tn2":0,"u_fn2":8,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":45,"u_pwm":25,"u_pwms":1,"u_plfo":0,"u_penv":0,"u_pdst":1,"u_hpf":0,"u_cut":26,"u_res":22,"u_slope":0,"u_fenv":40,"u_fenvs":0,"u_flfo":0,"u_fkbd":40,"u_vlev":80,"u_vlfo":0,"u_e1a":0,"u_e1d":44,"u_e1s":15,"u_e1r":30,"u_e1kf":0,"u_e1pol":0,"u_e2a":0,"u_e2d":55,"u_e2s":80,"u_e2r":22,"u_e2kf":0,"u_lfow":0,"u_lfor":55,"u_lfod":0,"u_glide":0,"u_velf":30,"u_vela":40,"u_tr":0,"u_hold":0,"l_w1":1,"l_r1":1,"l_w2":2,"l_tn2":0,"l_fn2":8,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":45,"l_pwm":25,"l_pwms":1,"l_plfo":0,"l_penv":0,"l_pdst":1,"l_hpf":0,"l_cut":26,"l_res":22,"l_slope":0,"l_fenv":40,"l_fenvs":0,"l_flfo":0,"l_fkbd":40,"l_vlev":80,"l_vlfo":0,"l_e1a":0,"l_e1d":44,"l_e1s":15,"l_e1r":30,"l_e1kf":0,"l_e1pol":0,"l_e2a":0,"l_e2d":55,"l_e2s":80,"l_e2r":22,"l_e2kf":0,"l_lfow":0,"l_lfor":55,"l_lfod":0,"l_glide":0,"l_velf":30,"l_vela":40,"l_tr":0,"l_hold":0,"kmode":0,"assign":0,"split":60,"udet":30,"bal":50,"age":25,"spread":30,"vol":89.5,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Unison Wall","s":{"u_w1":1,"u_r1":1,"u_w2":1,"u_tn2":0,"u_fn2":10,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":50,"u_pwm":0,"u_pwms":1,"u_plfo":0,"u_penv":0,"u_pdst":1,"u_hpf":0,"u_cut":34,"u_res":20,"u_slope":0,"u_fenv":35,"u_fenvs":0,"u_flfo":0,"u_fkbd":30,"u_vlev":80,"u_vlfo":0,"u_e1a":0,"u_e1d":50,"u_e1s":30,"u_e1r":30,"u_e1kf":0,"u_e1pol":0,"u_e2a":0,"u_e2d":50,"u_e2s":90,"u_e2r":25,"u_e2kf":0,"u_lfow":0,"u_lfor":55,"u_lfod":0,"u_glide":0,"u_velf":0,"u_vela":30,"u_tr":0,"u_hold":0,"l_w1":1,"l_r1":1,"l_w2":1,"l_tn2":0,"l_fn2":10,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":50,"l_pwm":0,"l_pwms":1,"l_plfo":0,"l_penv":0,"l_pdst":1,"l_hpf":0,"l_cut":34,"l_res":20,"l_slope":0,"l_fenv":35,"l_fenvs":0,"l_flfo":0,"l_fkbd":30,"l_vlev":80,"l_vlfo":0,"l_e1a":0,"l_e1d":50,"l_e1s":30,"l_e1r":30,"l_e1kf":0,"l_e1pol":0,"l_e2a":0,"l_e2d":50,"l_e2s":90,"l_e2r":25,"l_e2kf":0,"l_lfow":0,"l_lfor":55,"l_lfod":0,"l_glide":0,"l_velf":0,"l_vela":30,"l_tr":0,"l_hold":0,"kmode":0,"assign":1,"split":60,"udet":45,"bal":50,"age":40,"spread":70,"vol":74,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Deep Sub","s":{"u_w1":0,"u_r1":1,"u_w2":0,"u_tn2":0,"u_fn2":12,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":50,"u_pwm":0,"u_pwms":1,"u_plfo":0,"u_penv":0,"u_pdst":1,"u_hpf":0,"u_cut":46,"u_res":0,"u_slope":0,"u_fenv":10,"u_fenvs":0,"u_flfo":0,"u_fkbd":40,"u_vlev":80,"u_vlfo":0,"u_e1a":0,"u_e1d":50,"u_e1s":50,"u_e1r":30,"u_e1kf":0,"u_e1pol":0,"u_e2a":5,"u_e2d":50,"u_e2s":100,"u_e2r":30,"u_e2kf":0,"u_lfow":0,"u_lfor":55,"u_lfod":0,"u_glide":20,"u_velf":0,"u_vela":20,"u_tr":0,"u_hold":0,"l_w1":0,"l_r1":1,"l_w2":0,"l_tn2":0,"l_fn2":12,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":50,"l_pwm":0,"l_pwms":1,"l_plfo":0,"l_penv":0,"l_pdst":1,"l_hpf":0,"l_cut":46,"l_res":0,"l_slope":0,"l_fenv":10,"l_fenvs":0,"l_flfo":0,"l_fkbd":40,"l_vlev":80,"l_vlfo":0,"l_e1a":0,"l_e1d":50,"l_e1s":50,"l_e1r":30,"l_e1kf":0,"l_e1pol":0,"l_e2a":5,"l_e2d":50,"l_e2s":100,"l_e2r":30,"l_e2kf":0,"l_lfow":0,"l_lfor":55,"l_lfod":0,"l_glide":20,"l_velf":0,"l_vela":20,"l_tr":0,"l_hold":0,"kmode":0,"assign":0,"split":60,"udet":30,"bal":50,"age":20,"spread":30,"vol":69.5,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Sync Sweep","s":{"u_w1":1,"u_r1":1,"u_w2":1,"u_tn2":9,"u_fn2":12,"u_low2":0,"u_sync":1,"u_xmod":0,"u_vmix":100,"u_pwm":0,"u_pwms":1,"u_plfo":12,"u_penv":42,"u_pdst":0,"u_hpf":0,"u_cut":74,"u_res":15,"u_slope":0,"u_fenv":10,"u_fenvs":0,"u_flfo":0,"u_fkbd":50,"u_vlev":80,"u_vlfo":0,"u_e1a":0,"u_e1d":62,"u_e1s":15,"u_e1r":40,"u_e1kf":0,"u_e1pol":0,"u_e2a":0,"u_e2d":50,"u_e2s":85,"u_e2r":30,"u_e2kf":0,"u_lfow":0,"u_lfor":72,"u_lfod":45,"u_glide":22,"u_velf":0,"u_vela":30,"u_tr":0,"u_hold":0,"l_w1":1,"l_r1":1,"l_w2":1,"l_tn2":9,"l_fn2":12,"l_low2":0,"l_sync":1,"l_xmod":0,"l_vmix":100,"l_pwm":0,"l_pwms":1,"l_plfo":12,"l_penv":42,"l_pdst":0,"l_hpf":0,"l_cut":74,"l_res":15,"l_slope":0,"l_fenv":10,"l_fenvs":0,"l_flfo":0,"l_fkbd":50,"l_vlev":80,"l_vlfo":0,"l_e1a":0,"l_e1d":62,"l_e1s":15,"l_e1r":40,"l_e1kf":0,"l_e1pol":0,"l_e2a":0,"l_e2d":50,"l_e2s":85,"l_e2r":30,"l_e2kf":0,"l_lfow":0,"l_lfor":72,"l_lfod":45,"l_glide":22,"l_velf":0,"l_vela":30,"l_tr":0,"l_hold":0,"kmode":0,"assign":0,"split":60,"udet":30,"bal":50,"age":30,"spread":30,"vol":100,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Solo Voice","s":{"u_w1":3,"u_r1":1,"u_w2":1,"u_tn2":0,"u_fn2":6,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":40,"u_pwm":0,"u_pwms":1,"u_plfo":14,"u_penv":0,"u_pdst":1,"u_hpf":0,"u_cut":52,"u_res":30,"u_slope":0,"u_fenv":25,"u_fenvs":0,"u_flfo":0,"u_fkbd":60,"u_vlev":80,"u_vlfo":0,"u_e1a":20,"u_e1d":60,"u_e1s":60,"u_e1r":40,"u_e1kf":0,"u_e1pol":0,"u_e2a":10,"u_e2d":50,"u_e2s":100,"u_e2r":38,"u_e2kf":0,"u_lfow":0,"u_lfor":70,"u_lfod":50,"u_glide":30,"u_velf":30,"u_vela":40,"u_tr":0,"u_hold":0,"l_w1":3,"l_r1":1,"l_w2":1,"l_tn2":0,"l_fn2":6,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":40,"l_pwm":0,"l_pwms":1,"l_plfo":14,"l_penv":0,"l_pdst":1,"l_hpf":0,"l_cut":52,"l_res":30,"l_slope":0,"l_fenv":25,"l_fenvs":0,"l_flfo":0,"l_fkbd":60,"l_vlev":80,"l_vlfo":0,"l_e1a":20,"l_e1d":60,"l_e1s":60,"l_e1r":40,"l_e1kf":0,"l_e1pol":0,"l_e2a":10,"l_e2d":50,"l_e2s":100,"l_e2r":38,"l_e2kf":0,"l_lfow":0,"l_lfor":70,"l_lfod":50,"l_glide":30,"l_velf":30,"l_vela":40,"l_tr":0,"l_hold":0,"kmode":0,"assign":0,"split":60,"udet":30,"bal":50,"age":30,"spread":30,"vol":77,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Bright Poly","s":{"u_w1":1,"u_r1":1,"u_w2":2,"u_tn2":12,"u_fn2":10,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":40,"u_pwm":35,"u_pwms":1,"u_plfo":0,"u_penv":0,"u_pdst":1,"u_hpf":0,"u_cut":56,"u_res":20,"u_slope":0,"u_fenv":30,"u_fenvs":0,"u_flfo":0,"u_fkbd":60,"u_vlev":80,"u_vlfo":0,"u_e1a":0,"u_e1d":50,"u_e1s":30,"u_e1r":40,"u_e1kf":0,"u_e1pol":0,"u_e2a":0,"u_e2d":60,"u_e2s":70,"u_e2r":45,"u_e2kf":0,"u_lfow":0,"u_lfor":55,"u_lfod":0,"u_glide":0,"u_velf":30,"u_vela":45,"u_tr":0,"u_hold":0,"l_w1":1,"l_r1":1,"l_w2":2,"l_tn2":12,"l_fn2":10,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":40,"l_pwm":35,"l_pwms":1,"l_plfo":0,"l_penv":0,"l_pdst":1,"l_hpf":0,"l_cut":56,"l_res":20,"l_slope":0,"l_fenv":30,"l_fenvs":0,"l_flfo":0,"l_fkbd":60,"l_vlev":80,"l_vlfo":0,"l_e1a":0,"l_e1d":50,"l_e1s":30,"l_e1r":40,"l_e1kf":0,"l_e1pol":0,"l_e2a":0,"l_e2d":60,"l_e2s":70,"l_e2r":45,"l_e2kf":0,"l_lfow":0,"l_lfor":55,"l_lfod":0,"l_glide":0,"l_velf":30,"l_vela":45,"l_tr":0,"l_hold":0,"kmode":0,"assign":3,"split":60,"udet":30,"bal":50,"age":35,"spread":50,"vol":93.5,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Rubber Bass","s":{"u_w1":3,"u_r1":1,"u_w2":1,"u_tn2":0,"u_fn2":6,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":25,"u_pwm":0,"u_pwms":1,"u_plfo":0,"u_penv":0,"u_pdst":1,"u_hpf":0,"u_cut":24,"u_res":52,"u_slope":0,"u_fenv":42,"u_fenvs":0,"u_flfo":0,"u_fkbd":40,"u_vlev":80,"u_vlfo":0,"u_e1a":0,"u_e1d":42,"u_e1s":5,"u_e1r":30,"u_e1kf":0,"u_e1pol":0,"u_e2a":0,"u_e2d":56,"u_e2s":70,"u_e2r":20,"u_e2kf":0,"u_lfow":0,"u_lfor":55,"u_lfod":0,"u_glide":18,"u_velf":35,"u_vela":40,"u_tr":0,"u_hold":0,"l_w1":3,"l_r1":1,"l_w2":1,"l_tn2":0,"l_fn2":6,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":25,"l_pwm":0,"l_pwms":1,"l_plfo":0,"l_penv":0,"l_pdst":1,"l_hpf":0,"l_cut":24,"l_res":52,"l_slope":0,"l_fenv":42,"l_fenvs":0,"l_flfo":0,"l_fkbd":40,"l_vlev":80,"l_vlfo":0,"l_e1a":0,"l_e1d":42,"l_e1s":5,"l_e1r":30,"l_e1kf":0,"l_e1pol":0,"l_e2a":0,"l_e2d":56,"l_e2s":70,"l_e2r":20,"l_e2kf":0,"l_lfow":0,"l_lfor":55,"l_lfod":0,"l_glide":18,"l_velf":35,"l_vela":40,"l_tr":0,"l_hold":0,"kmode":0,"assign":0,"split":60,"udet":30,"bal":50,"age":20,"spread":30,"vol":88.5,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Pulse Bass","s":{"u_w1":2,"u_r1":1,"u_w2":2,"u_tn2":0,"u_fn2":10,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":50,"u_pwm":60,"u_pwms":2,"u_plfo":0,"u_penv":0,"u_pdst":1,"u_hpf":0,"u_cut":40,"u_res":15,"u_slope":0,"u_fenv":22,"u_fenvs":0,"u_flfo":0,"u_fkbd":40,"u_vlev":80,"u_vlfo":0,"u_e1a":0,"u_e1d":50,"u_e1s":30,"u_e1r":30,"u_e1kf":0,"u_e1pol":0,"u_e2a":0,"u_e2d":50,"u_e2s":100,"u_e2r":22,"u_e2kf":0,"u_lfow":0,"u_lfor":50,"u_lfod":0,"u_glide":0,"u_velf":0,"u_vela":35,"u_tr":0,"u_hold":0,"l_w1":2,"l_r1":1,"l_w2":2,"l_tn2":0,"l_fn2":10,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":50,"l_pwm":60,"l_pwms":2,"l_plfo":0,"l_penv":0,"l_pdst":1,"l_hpf":0,"l_cut":40,"l_res":15,"l_slope":0,"l_fenv":22,"l_fenvs":0,"l_flfo":0,"l_fkbd":40,"l_vlev":80,"l_vlfo":0,"l_e1a":0,"l_e1d":50,"l_e1s":30,"l_e1r":30,"l_e1kf":0,"l_e1pol":0,"l_e2a":0,"l_e2d":50,"l_e2s":100,"l_e2r":22,"l_e2kf":0,"l_lfow":0,"l_lfor":50,"l_lfod":0,"l_glide":0,"l_velf":0,"l_vela":35,"l_tr":0,"l_hold":0,"kmode":0,"assign":0,"split":60,"udet":30,"bal":50,"age":25,"spread":30,"vol":72,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Sync Growl","s":{"u_w1":1,"u_r1":1,"u_w2":1,"u_tn2":7,"u_fn2":12,"u_low2":0,"u_sync":1,"u_xmod":0,"u_vmix":85,"u_pwm":0,"u_pwms":1,"u_plfo":0,"u_penv":30,"u_pdst":0,"u_hpf":0,"u_cut":54,"u_res":20,"u_slope":0,"u_fenv":22,"u_fenvs":0,"u_flfo":0,"u_fkbd":40,"u_vlev":100,"u_vlfo":0,"u_e1a":0,"u_e1d":50,"u_e1s":10,"u_e1r":30,"u_e1kf":0,"u_e1pol":0,"u_e2a":0,"u_e2d":50,"u_e2s":100,"u_e2r":24,"u_e2kf":0,"u_lfow":0,"u_lfor":55,"u_lfod":0,"u_glide":0,"u_velf":0,"u_vela":30,"u_tr":0,"u_hold":0,"l_w1":1,"l_r1":1,"l_w2":1,"l_tn2":7,"l_fn2":12,"l_low2":0,"l_sync":1,"l_xmod":0,"l_vmix":85,"l_pwm":0,"l_pwms":1,"l_plfo":0,"l_penv":30,"l_pdst":0,"l_hpf":0,"l_cut":54,"l_res":20,"l_slope":0,"l_fenv":22,"l_fenvs":0,"l_flfo":0,"l_fkbd":40,"l_vlev":100,"l_vlfo":0,"l_e1a":0,"l_e1d":50,"l_e1s":10,"l_e1r":30,"l_e1kf":0,"l_e1pol":0,"l_e2a":0,"l_e2d":50,"l_e2s":100,"l_e2r":24,"l_e2kf":0,"l_lfow":0,"l_lfor":55,"l_lfod":0,"l_glide":0,"l_velf":0,"l_vela":30,"l_tr":0,"l_hold":0,"kmode":0,"assign":0,"split":60,"udet":30,"bal":50,"age":20,"spread":30,"vol":94.5,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Fifth Stack","s":{"u_w1":1,"u_r1":1,"u_w2":1,"u_tn2":7,"u_fn2":5,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":40,"u_pwm":0,"u_pwms":1,"u_plfo":0,"u_penv":0,"u_pdst":1,"u_hpf":0,"u_cut":60,"u_res":15,"u_slope":0,"u_fenv":20,"u_fenvs":0,"u_flfo":0,"u_fkbd":60,"u_vlev":80,"u_vlfo":0,"u_e1a":0,"u_e1d":55,"u_e1s":40,"u_e1r":40,"u_e1kf":0,"u_e1pol":0,"u_e2a":0,"u_e2d":50,"u_e2s":100,"u_e2r":36,"u_e2kf":0,"u_lfow":0,"u_lfor":55,"u_lfod":0,"u_glide":20,"u_velf":0,"u_vela":30,"u_tr":0,"u_hold":0,"l_w1":1,"l_r1":1,"l_w2":1,"l_tn2":7,"l_fn2":5,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":40,"l_pwm":0,"l_pwms":1,"l_plfo":0,"l_penv":0,"l_pdst":1,"l_hpf":0,"l_cut":60,"l_res":15,"l_slope":0,"l_fenv":20,"l_fenvs":0,"l_flfo":0,"l_fkbd":60,"l_vlev":80,"l_vlfo":0,"l_e1a":0,"l_e1d":55,"l_e1s":40,"l_e1r":40,"l_e1kf":0,"l_e1pol":0,"l_e2a":0,"l_e2d":50,"l_e2s":100,"l_e2r":36,"l_e2kf":0,"l_lfow":0,"l_lfor":55,"l_lfod":0,"l_glide":20,"l_velf":0,"l_vela":30,"l_tr":0,"l_hold":0,"kmode":0,"assign":1,"split":60,"udet":35,"bal":50,"age":40,"spread":80,"vol":69.5,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Whistler","s":{"u_w1":0,"u_r1":1,"u_w2":0,"u_tn2":12,"u_fn2":12,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":20,"u_pwm":0,"u_pwms":1,"u_plfo":10,"u_penv":0,"u_pdst":1,"u_hpf":0,"u_cut":62,"u_res":72,"u_slope":0,"u_fenv":3,"u_fenvs":0,"u_flfo":0,"u_fkbd":100,"u_vlev":100,"u_vlfo":0,"u_e1a":0,"u_e1d":45,"u_e1s":40,"u_e1r":30,"u_e1kf":0,"u_e1pol":0,"u_e2a":30,"u_e2d":50,"u_e2s":100,"u_e2r":40,"u_e2kf":0,"u_lfow":0,"u_lfor":70,"u_lfod":50,"u_glide":34,"u_velf":0,"u_vela":30,"u_tr":0,"u_hold":0,"l_w1":0,"l_r1":1,"l_w2":0,"l_tn2":12,"l_fn2":12,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":20,"l_pwm":0,"l_pwms":1,"l_plfo":10,"l_penv":0,"l_pdst":1,"l_hpf":0,"l_cut":62,"l_res":72,"l_slope":0,"l_fenv":3,"l_fenvs":0,"l_flfo":0,"l_fkbd":100,"l_vlev":100,"l_vlfo":0,"l_e1a":0,"l_e1d":45,"l_e1s":40,"l_e1r":30,"l_e1kf":0,"l_e1pol":0,"l_e2a":30,"l_e2d":50,"l_e2s":100,"l_e2r":40,"l_e2kf":0,"l_lfow":0,"l_lfor":70,"l_lfod":50,"l_glide":34,"l_velf":0,"l_vela":30,"l_tr":0,"l_hold":0,"kmode":0,"assign":0,"split":60,"udet":30,"bal":50,"age":20,"spread":30,"vol":100,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"PWM Solo","s":{"u_w1":2,"u_r1":1,"u_w2":2,"u_tn2":-12,"u_fn2":8,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":40,"u_pwm":65,"u_pwms":2,"u_plfo":0,"u_penv":0,"u_pdst":1,"u_hpf":0,"u_cut":58,"u_res":20,"u_slope":0,"u_fenv":20,"u_fenvs":0,"u_flfo":0,"u_fkbd":60,"u_vlev":80,"u_vlfo":0,"u_e1a":0,"u_e1d":55,"u_e1s":40,"u_e1r":40,"u_e1kf":0,"u_e1pol":0,"u_e2a":4,"u_e2d":50,"u_e2s":100,"u_e2r":36,"u_e2kf":0,"u_lfow":0,"u_lfor":58,"u_lfod":0,"u_glide":26,"u_velf":30,"u_vela":35,"u_tr":0,"u_hold":0,"l_w1":2,"l_r1":1,"l_w2":2,"l_tn2":-12,"l_fn2":8,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":40,"l_pwm":65,"l_pwms":2,"l_plfo":0,"l_penv":0,"l_pdst":1,"l_hpf":0,"l_cut":58,"l_res":20,"l_slope":0,"l_fenv":20,"l_fenvs":0,"l_flfo":0,"l_fkbd":60,"l_vlev":80,"l_vlfo":0,"l_e1a":0,"l_e1d":55,"l_e1s":40,"l_e1r":40,"l_e1kf":0,"l_e1pol":0,"l_e2a":4,"l_e2d":50,"l_e2s":100,"l_e2r":36,"l_e2kf":0,"l_lfow":0,"l_lfor":58,"l_lfod":0,"l_glide":26,"l_velf":30,"l_vela":35,"l_tr":0,"l_hold":0,"kmode":0,"assign":0,"split":60,"udet":30,"bal":50,"age":30,"spread":30,"vol":71,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}}]},{"name":"Layers & FX","presets":[{"n":"Bass and Pad","s":{"u_w1":2,"u_r1":1,"u_w2":2,"u_tn2":0,"u_fn2":18,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":50,"u_pwm":60,"u_pwms":2,"u_plfo":0,"u_penv":0,"u_pdst":1,"u_hpf":0,"u_cut":58,"u_res":8,"u_slope":0,"u_fenv":8,"u_fenvs":0,"u_flfo":0,"u_fkbd":50,"u_vlev":80,"u_vlfo":0,"u_e1a":0,"u_e1d":45,"u_e1s":40,"u_e1r":30,"u_e1kf":0,"u_e1pol":0,"u_e2a":55,"u_e2d":50,"u_e2s":100,"u_e2r":60,"u_e2kf":0,"u_lfow":0,"u_lfor":50,"u_lfod":0,"u_glide":0,"u_velf":0,"u_vela":20,"u_tr":0,"u_hold":0,"l_w1":1,"l_r1":0,"l_w2":2,"l_tn2":-12,"l_fn2":12,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":40,"l_pwm":20,"l_pwms":1,"l_plfo":0,"l_penv":0,"l_pdst":1,"l_hpf":0,"l_cut":22,"l_res":25,"l_slope":0,"l_fenv":42,"l_fenvs":0,"l_flfo":0,"l_fkbd":30,"l_vlev":80,"l_vlfo":0,"l_e1a":0,"l_e1d":45,"l_e1s":15,"l_e1r":30,"l_e1kf":0,"l_e1pol":0,"l_e2a":0,"l_e2d":55,"l_e2s":70,"l_e2r":30,"l_e2kf":0,"l_lfow":0,"l_lfor":55,"l_lfod":0,"l_glide":0,"l_velf":0,"l_vela":40,"l_tr":0,"l_hold":0,"kmode":2,"assign":2,"split":48,"udet":30,"bal":50,"age":40,"spread":60,"vol":49.5,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Brass on Strings","s":{"u_w1":1,"u_r1":1,"u_w2":1,"u_tn2":0,"u_fn2":10,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":50,"u_pwm":0,"u_pwms":1,"u_plfo":0,"u_penv":0,"u_pdst":1,"u_hpf":0,"u_cut":34,"u_res":8,"u_slope":0,"u_fenv":50,"u_fenvs":0,"u_flfo":0,"u_fkbd":40,"u_vlev":80,"u_vlfo":0,"u_e1a":26,"u_e1d":50,"u_e1s":30,"u_e1r":35,"u_e1kf":0,"u_e1pol":0,"u_e2a":10,"u_e2d":62,"u_e2s":35,"u_e2r":40,"u_e2kf":0,"u_lfow":0,"u_lfor":55,"u_lfod":0,"u_glide":0,"u_velf":40,"u_vela":50,"u_tr":0,"u_hold":0,"l_w1":2,"l_r1":1,"l_w2":2,"l_tn2":12,"l_fn2":20,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":42,"l_pwm":70,"l_pwms":2,"l_plfo":0,"l_penv":0,"l_pdst":1,"l_hpf":20,"l_cut":60,"l_res":5,"l_slope":0,"l_fenv":6,"l_fenvs":0,"l_flfo":0,"l_fkbd":60,"l_vlev":80,"l_vlfo":0,"l_e1a":0,"l_e1d":45,"l_e1s":40,"l_e1r":30,"l_e1kf":0,"l_e1pol":0,"l_e2a":60,"l_e2d":50,"l_e2s":100,"l_e2r":62,"l_e2kf":0,"l_lfow":0,"l_lfor":52,"l_lfod":0,"l_glide":0,"l_velf":0,"l_vela":20,"l_tr":0,"l_hold":0,"kmode":1,"assign":2,"split":60,"udet":30,"bal":50,"age":45,"spread":60,"vol":49.5,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Random Steps","s":{"u_w1":2,"u_r1":1,"u_w2":1,"u_tn2":0,"u_fn2":10,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":40,"u_pwm":30,"u_pwms":1,"u_plfo":0,"u_penv":0,"u_pdst":1,"u_hpf":0,"u_cut":46,"u_res":60,"u_slope":0,"u_fenv":0,"u_fenvs":0,"u_flfo":50,"u_fkbd":30,"u_vlev":80,"u_vlfo":0,"u_e1a":0,"u_e1d":45,"u_e1s":40,"u_e1r":30,"u_e1kf":0,"u_e1pol":0,"u_e2a":10,"u_e2d":50,"u_e2s":100,"u_e2r":50,"u_e2kf":0,"u_lfow":3,"u_lfor":80,"u_lfod":0,"u_glide":0,"u_velf":0,"u_vela":10,"u_tr":0,"u_hold":0,"l_w1":2,"l_r1":1,"l_w2":1,"l_tn2":0,"l_fn2":10,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":40,"l_pwm":30,"l_pwms":1,"l_plfo":0,"l_penv":0,"l_pdst":1,"l_hpf":0,"l_cut":46,"l_res":60,"l_slope":0,"l_fenv":0,"l_fenvs":0,"l_flfo":50,"l_fkbd":30,"l_vlev":80,"l_vlfo":0,"l_e1a":0,"l_e1d":45,"l_e1s":40,"l_e1r":30,"l_e1kf":0,"l_e1pol":0,"l_e2a":10,"l_e2d":50,"l_e2s":100,"l_e2r":50,"l_e2kf":0,"l_lfow":3,"l_lfor":80,"l_lfod":0,"l_glide":0,"l_velf":0,"l_vela":10,"l_tr":0,"l_hold":0,"kmode":0,"assign":2,"split":60,"udet":30,"bal":50,"age":40,"spread":70,"vol":54.5,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"North Wind","s":{"u_w1":1,"u_r1":1,"u_w2":3,"u_tn2":0,"u_fn2":12,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":100,"u_pwm":0,"u_pwms":1,"u_plfo":0,"u_penv":0,"u_pdst":1,"u_hpf":0,"u_cut":68,"u_res":50,"u_slope":0,"u_fenv":0,"u_fenvs":0,"u_flfo":22,"u_fkbd":100,"u_vlev":100,"u_vlfo":0,"u_e1a":0,"u_e1d":45,"u_e1s":40,"u_e1r":30,"u_e1kf":0,"u_e1pol":0,"u_e2a":70,"u_e2d":50,"u_e2s":100,"u_e2r":74,"u_e2kf":0,"u_lfow":0,"u_lfor":24,"u_lfod":0,"u_glide":0,"u_velf":0,"u_vela":10,"u_tr":0,"u_hold":0,"l_w1":1,"l_r1":1,"l_w2":3,"l_tn2":0,"l_fn2":12,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":100,"l_pwm":0,"l_pwms":1,"l_plfo":0,"l_penv":0,"l_pdst":1,"l_hpf":0,"l_cut":68,"l_res":50,"l_slope":0,"l_fenv":0,"l_fenvs":0,"l_flfo":22,"l_fkbd":100,"l_vlev":100,"l_vlfo":0,"l_e1a":0,"l_e1d":45,"l_e1s":40,"l_e1r":30,"l_e1kf":0,"l_e1pol":0,"l_e2a":70,"l_e2d":50,"l_e2s":100,"l_e2r":74,"l_e2kf":0,"l_lfow":0,"l_lfor":24,"l_lfod":0,"l_glide":0,"l_velf":0,"l_vela":10,"l_tr":0,"l_hold":0,"kmode":0,"assign":2,"split":60,"udet":30,"bal":50,"age":60,"spread":90,"vol":100,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Octave Stack","s":{"u_w1":2,"u_r1":2,"u_w2":1,"u_tn2":12,"u_fn2":10,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":40,"u_pwm":30,"u_pwms":1,"u_plfo":0,"u_penv":0,"u_pdst":1,"u_hpf":0,"u_cut":60,"u_res":15,"u_slope":0,"u_fenv":25,"u_fenvs":0,"u_flfo":0,"u_fkbd":50,"u_vlev":80,"u_vlfo":0,"u_e1a":0,"u_e1d":50,"u_e1s":30,"u_e1r":30,"u_e1kf":0,"u_e1pol":0,"u_e2a":0,"u_e2d":50,"u_e2s":90,"u_e2r":40,"u_e2kf":0,"u_lfow":0,"u_lfor":55,"u_lfod":0,"u_glide":0,"u_velf":0,"u_vela":40,"u_tr":0,"u_hold":0,"l_w1":1,"l_r1":0,"l_w2":1,"l_tn2":12,"l_fn2":8,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":50,"l_pwm":0,"l_pwms":1,"l_plfo":0,"l_penv":0,"l_pdst":1,"l_hpf":0,"l_cut":44,"l_res":10,"l_slope":0,"l_fenv":20,"l_fenvs":0,"l_flfo":0,"l_fkbd":50,"l_vlev":80,"l_vlfo":0,"l_e1a":0,"l_e1d":50,"l_e1s":40,"l_e1r":30,"l_e1kf":0,"l_e1pol":0,"l_e2a":0,"l_e2d":50,"l_e2s":100,"l_e2r":40,"l_e2kf":0,"l_lfow":0,"l_lfor":55,"l_lfod":0,"l_glide":0,"l_velf":0,"l_vela":40,"l_tr":0,"l_hold":0,"kmode":1,"assign":2,"split":60,"udet":30,"bal":50,"age":40,"spread":60,"vol":74,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Pluck on Pad","s":{"u_w1":2,"u_r1":1,"u_w2":1,"u_tn2":12,"u_fn2":8,"u_low2":0,"u_sync":0,"u_xmod":0,"u_vmix":35,"u_pwm":40,"u_pwms":1,"u_plfo":0,"u_penv":0,"u_pdst":1,"u_hpf":0,"u_cut":32,"u_res":30,"u_slope":0,"u_fenv":50,"u_fenvs":0,"u_flfo":0,"u_fkbd":60,"u_vlev":80,"u_vlfo":0,"u_e1a":0,"u_e1d":44,"u_e1s":0,"u_e1r":44,"u_e1kf":0,"u_e1pol":0,"u_e2a":0,"u_e2d":56,"u_e2s":0,"u_e2r":50,"u_e2kf":0,"u_lfow":0,"u_lfor":55,"u_lfod":0,"u_glide":0,"u_velf":40,"u_vela":45,"u_tr":0,"u_hold":0,"l_w1":1,"l_r1":1,"l_w2":1,"l_tn2":0,"l_fn2":16,"l_low2":0,"l_sync":0,"l_xmod":0,"l_vmix":50,"l_pwm":0,"l_pwms":1,"l_plfo":0,"l_penv":0,"l_pdst":1,"l_hpf":0,"l_cut":48,"l_res":10,"l_slope":0,"l_fenv":10,"l_fenvs":0,"l_flfo":0,"l_fkbd":50,"l_vlev":80,"l_vlfo":0,"l_e1a":60,"l_e1d":65,"l_e1s":70,"l_e1r":30,"l_e1kf":0,"l_e1pol":0,"l_e2a":55,"l_e2d":50,"l_e2s":90,"l_e2r":62,"l_e2kf":0,"l_lfow":0,"l_lfor":55,"l_lfod":0,"l_glide":0,"l_velf":0,"l_vela":20,"l_tr":0,"l_hold":0,"kmode":1,"assign":2,"split":60,"udet":30,"bal":50,"age":45,"spread":70,"vol":74,"tune":0,"bendv":2,"bendf":0,"wvco":30,"wvcf":0,"cho":0,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}}]}];
var SOUND_KEYS = ["u_w1","u_r1","u_w2","u_tn2","u_fn2","u_low2","u_sync","u_xmod","u_vmix","u_pwm","u_pwms","u_plfo","u_penv","u_pdst","u_hpf","u_cut","u_res","u_slope","u_fenv","u_fenvs","u_flfo","u_fkbd","u_vlev","u_vlfo","u_e1a","u_e1d","u_e1s","u_e1r","u_e1kf","u_e1pol","u_e2a","u_e2d","u_e2s","u_e2r","u_e2kf","u_lfow","u_lfor","u_lfod","u_glide","u_velf","u_vela","u_tr","u_hold","l_w1","l_r1","l_w2","l_tn2","l_fn2","l_low2","l_sync","l_xmod","l_vmix","l_pwm","l_pwms","l_plfo","l_penv","l_pdst","l_hpf","l_cut","l_res","l_slope","l_fenv","l_fenvs","l_flfo","l_fkbd","l_vlev","l_vlfo","l_e1a","l_e1d","l_e1s","l_e1r","l_e1kf","l_e1pol","l_e2a","l_e2d","l_e2s","l_e2r","l_e2kf","l_lfow","l_lfor","l_lfod","l_glide","l_velf","l_vela","l_tr","l_hold","kmode","assign","split","udet","bal","age","spread","vol","tune","bendv","bendf","wvco","wvcf","cho","dlyon","dlydiv","dlyfb","dlymix","dlytone","dlypp","revon","revsize","revdamp","revmix"];
var PRODUCT = 'STS-J8', ON_ACCENT = [0.16, 0.05, 0.03];

//
// The STS family look, shared by the devices' faces (v8ui): colours, type, rounded panels, glow strokes, knobs,
// pills, segmented switches, number fields, icon buttons, selectors, the STS mark and wordmark. The device's own
// script defines what these read: R (hit regions), hover, drag, shown / vals / spec (parameter values), fmt()
// (value text), noteFlash, spin, VERSION, STS_MARK.

var LIME = [0.79, 1.0, 0.32], PINK = [1.0, 0.34, 0.56], CYAN = [0.32, 0.84, 1.0], BLUE = [0.47, 0.6, 1.0], AMBER = [1.0, 0.74, 0.32];
var ORANGE = [1.0, 0.56, 0.2], RED = [1.0, 0.38, 0.33], VIOLET = [0.66, 0.5, 1.0];
// each STS device has its own colour (STS-ACID lime): ACCENT, and the gradients of its mark and wordmark
var ACCENT = LIME, MARK_A = LIME, MARK_B = CYAN, WORD_B = [0.45, 1, 0.8];
var INK = [0.92, 0.93, 0.95], DIM = [0.52, 0.54, 0.6], FAINT = [0.33, 0.35, 0.4];
var F_BOLD = 'Ableton Sans Bold', F_MED = 'Ableton Sans Medium', F_LIGHT = 'Ableton Sans Light';
var g = mgraphics;
// where the face runs: 'live' (the Max for Live device) or 'plugin' (the VST3/CLAP build defines HOST_KIND before this file)
var HOST = typeof HOST_KIND !== 'undefined' ? HOST_KIND : 'live';
function rgba(c, a) { g.set_source_rgba(c[0], c[1], c[2], a === undefined ? 1 : a); }
function mix(c, d, t) { return [c[0] + (d[0] - c[0]) * t, c[1] + (d[1] - c[1]) * t, c[2] + (d[2] - c[2]) * t]; }
function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
function rr(x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  g.new_path(); g.move_to(x + r, y); g.line_to(x + w - r, y); g.arc(x + w - r, y + r, r, -Math.PI / 2, 0); g.line_to(x + w, y + h - r);
  g.arc(x + w - r, y + h - r, r, 0, Math.PI / 2); g.line_to(x + r, y + h); g.arc(x + r, y + h - r, r, Math.PI / 2, Math.PI); g.line_to(x, y + r);
  g.arc(x + r, y + r, r, Math.PI, 1.5 * Math.PI); g.close_path();
}
function vgrad(y0, y1, stops) { var p = g.pattern_create_linear(0, y0, 0, y1); stops.forEach(function (s) { p.add_color_stop_rgba(s[0], s[1][0], s[1][1], s[1][2], s[2]); }); g.set_source(p); }
function font(f, size) { g.select_font_face(f); g.set_font_size(size); }
/** text with letter spacing; align 0 left, 0.5 centre, 1 right; returns the width */
function text(str, x, y, f, size, col, a, align, track) {
  font(f, size); track = track || 0; str = '' + str;
  var w = 0, ws = []; for (var i = 0; i < str.length; i++) { var cw = g.text_measure(str[i])[0]; ws.push(cw); w += cw; } w += track * Math.max(0, str.length - 1);
  var cx = x - w * (align || 0);
  if (col) rgba(col, a);
  if (!track) { g.move_to(cx, y); g.show_text(str); return w; }
  for (var k = 0; k < str.length; k++) { g.move_to(cx, y); g.show_text(str[k]); cx += ws[k] + track; }
  return w;
}
/** stroke the current path as a soft glow + core */
function glowStroke(col, a, width) {
  g.set_line_cap('round');
  rgba(col, 0.06 * a); g.set_line_width(width * 5); g.stroke_preserve();
  rgba(col, 0.14 * a); g.set_line_width(width * 2.6); g.stroke_preserve();
  rgba(col, a); g.set_line_width(width); g.stroke();
}
/** a section of the face: no card around it (v2, flat) — an open zone with a hairline on its left */
function panel(x, y, w, h) {
  if (x > 12) { g.new_path(); g.move_to(x - 3.5, y + 10); g.line_to(x - 3.5, y + h - 10); rgba([1, 1, 1], 0.07); g.set_line_width(1); g.stroke(); }
}
/** a section with its name: a small accent dot and the label, nothing boxed */
function stsSection(x, w, name, col) {
  panel(x, 6, w, 157);
  if (name) { g.new_path(); g.arc(x + 12.5, 17, 1.8, 0, 2 * Math.PI); rgba(col || ACCENT, 0.9); g.fill(); text(name, x + 19, 20, F_BOLD, 7.5, DIM, 1, 0, 1.6); }
}
/** an LED (a lamp with a soft halo when lit) */
function stsLed(cx, cy, on, col) {
  if (on) { var h = g.pattern_create_radial(cx, cy, 0, cx, cy, 7); h.add_color_stop_rgba(0, col[0], col[1], col[2], 0.45); h.add_color_stop_rgba(1, col[0], col[1], col[2], 0); g.set_source(h); g.new_path(); g.arc(cx, cy, 7, 0, 2 * Math.PI); g.fill(); }
  g.new_path(); g.arc(cx, cy, 2.6, 0, 2 * Math.PI); rgba(on ? mix(col, [1, 1, 1], 0.3) : [0.2, 0.21, 0.23], 1); g.fill();
}
/** a flat key: a soft fill, tinted when on (no outline) */
function stsKey(x, y, w, h, on, col, hot) {
  rr(x, y, w, h, Math.min(5, h / 2)); if (on) rgba(col, hot ? 0.24 : 0.17); else rgba([1, 1, 1], hot ? 0.09 : 0.05); g.fill();
}
/** a switch with an LED and its label (the family's on / off control) */
function stsLedSwitch(id, x, y, w, label, on, col, key, value) {
  var hot = hover === id, h = 16; R.push({ id: id, kind: 'toggle', extra: key, x: x, y: y, w: w, h: h });
  stsKey(x, y, w, h, on, col, hot); stsLed(x + 8.5, y + h / 2, on, col);
  if (value) text(value, x + 16 + (w - 20) / 2, y + 11.5, F_MED, 8.5, col, 1, 0.5, 0.2);
  else text(label, x + 16 + (w - 20) / 2, y + 11, F_BOLD, 7.5, on ? INK : DIM, 1, 0.5, 0.8);
}
/** the page tabs: words in a column, the page shown in the accent with a bar beside it (no boxes); the SEQ tab
 *  pulses with the steps while the sequencer runs */
function stsPageTabs(x, w, labels, seqIndex, running, onText) {
  panel(x, 6, w, 157);
  var th = 151 / labels.length;
  for (var i = 0; i < labels.length; i++) {
    var ty = 9 + i * th, sel = page === i, id = 'page:' + i, hot = hover === id;
    R.push({ id: id, kind: 'page', n: i, x: x, y: ty, w: w, h: th });
    if (sel) { rr(x + 1, ty + 5, 2.5, th - 10, 1.25); rgba(ACCENT, 1); g.fill(); rr(x + 5, ty + 2, w - 7, th - 4, 5); rgba(ACCENT, 0.1); g.fill(); }
    var run = i === seqIndex && !sel && running, pl = 0.55 + 0.45 * (seqCur >= 0 ? seqFlash[seqCur] : 0);
    var tc = sel ? ACCENT : run ? ACCENT : hot ? INK : DIM, ta = run ? pl : 1;
    if (th < 36) text(labels[i], x + w / 2 + 2, ty + th / 2 + 2.8, F_BOLD, 7.5, tc, ta, 0.5, 0.4);   // short tabs: the word across
    else { g.save(); g.translate(x + w / 2 + 4.6, ty + th / 2); g.rotate(-Math.PI / 2); text(labels[i], 0, 0, F_BOLD, 7.5, tc, ta, 0.5, 1.4); g.restore(); }
  }
}
/** the sequencer's mode switch — the same control, in the same place (the SEQ header's left end), on every device:
 *  OFF | SEQ (| ARP) */
function stsSeqMode(x, y, k, labels) { segmented('sw:' + k, k, x, y, 34 * labels.length, 16, labels, ACCENT); return x + 34 * labels.length + 4; }
/** the sequencer's clock: FREE (its own tempo) | LIVE (Live's transport; HOST in the plugin), then the tempo field */
function stsSeqSync(x, y, k, live) {
  segmented('sw:' + k, k, x, y, 60, 16, ['FREE', HOST === 'plugin' ? 'HOST' : 'LIVE'], ACCENT);
  field('f:bpm', 'bpm', x + 64, y, 52, 16, live ? 'SYNC' : vals.bpm.toFixed(1), 'BPM', live);
  return x + 120;
}


var A0 = 0.75 * Math.PI, SWEEP = 1.5 * Math.PI;
/** quiet: no label / value text under it (its label is drawn by someone else, e.g. a switch) */
function knob(k, cx, cy, r, label, col, quiet) {
  var p = spec[k], t = clamp01((shown[k] - p.min) / (p.max - p.min)), bip = p.min < 0, id = 'k:' + k;
  var hot = hover === id || (drag && drag.id === id);
  R.push({ id: id, kind: 'knob', k: k, x: cx - r - 6, y: cy - r - 6, w: 2 * r + 12, h: 2 * r + 22 });
  var tr = r + 4.5, a = A0 + t * SWEEP, from = bip ? 1.5 * Math.PI : A0;
  g.set_line_cap('round');
  g.new_path(); g.arc(cx, cy, tr, A0, A0 + SWEEP); rgba([1, 1, 1], hot ? 0.12 : 0.065); g.set_line_width(2.2); g.stroke();
  if (Math.abs(a - from) > 0.01) { g.new_path(); if (a >= from) g.arc(cx, cy, tr, from, a); else g.arc(cx, cy, tr, a, from); glowStroke(col, hot ? 1 : 0.92, 2.2); }
  // body: a flat disc, lit softly from above (v2: no rim, no drop shadow)
  vgrad(cy - r, cy + r, [[0, [hot ? 0.25 : 0.21, hot ? 0.255 : 0.215, hot ? 0.28 : 0.235], 1], [1, [0.115, 0.12, 0.135], 1]]);
  g.new_path(); g.arc(cx, cy, r, 0, 2 * Math.PI); g.fill();
  // pointer
  var ca = Math.cos(a), sa = Math.sin(a);
  g.new_path(); g.move_to(cx + ca * r * 0.32, cy + sa * r * 0.32); g.line_to(cx + ca * r * 0.78, cy + sa * r * 0.78);
  g.set_line_cap('round'); rgba(INK, 0.95); g.set_line_width(r > 16 ? 2.4 : 2); g.stroke();
  // label, or the value while hovered / dragged
  var ly = cy + r + 15;
  if (quiet) return;
  if (hot) text(fmt(k, vals[k]), cx, ly, F_MED, 9, col, 1, 0.5, 0.3);
  else text(label, cx, ly, F_BOLD, 7.5, DIM, 1, 0.5, 1.2);
}
function pill(id, x, y, w, h, label, on, col, kind, extra, size) {
  var hot = hover === id; R.push({ id: id, kind: kind || 'button', x: x, y: y, w: w, h: h, extra: extra });
  rr(x, y, w, h, h / 2);
  if (on) { vgrad(y, y + h, [[0, col, 0.95], [1, mix(col, [0, 0, 0], 0.18), 0.95]]); g.fill(); rr(x, y, w, h, h / 2); glowStroke(col, 0.5, 1); }
  else { rgba([1, 1, 1], hot ? 0.1 : 0.055); g.fill(); }
  if (label) text(label, x + w / 2, y + h / 2 + (size || 7.5) * 0.4, F_BOLD, size || 7.5, on ? [0.06, 0.07, 0.05] : (hot ? INK : DIM), 1, 0.5, size ? 0.6 : 1);
}
function segmented(id, k, x, y, w, h, labels, col) {
  var n = labels.length, sw = w / n, pos = shown[k], hot = hover === id;
  R.push({ id: id, kind: 'seg', k: k, x: x, y: y, w: w, h: h, n: n });
  rr(x, y, w, h, h / 2); rgba(hot ? [1, 1, 1] : [0, 0, 0], hot ? 0.07 : 0.3); g.fill();
  var kx = x + 2 + pos * sw; rr(kx, y + 2, sw - 4, h - 4, (h - 4) / 2); vgrad(y, y + h, [[0, col, 1], [1, mix(col, [0, 0, 0], 0.2), 1]]); g.fill();
  rr(kx, y + 2, sw - 4, h - 4, (h - 4) / 2); glowStroke(col, 0.35, 1);
  for (var i = 0; i < n; i++) { var on = Math.round(vals[k]) === i; text(labels[i], x + sw * (i + 0.5), y + h / 2 + 3, F_BOLD, 7.5, on ? [0.06, 0.07, 0.05] : DIM, 1, 0.5, 1); }
}
function field(id, k, x, y, w, h, value, unit, dim) {
  var hot = hover === id || (drag && drag.id === id); R.push({ id: id, kind: 'field', k: k, x: x, y: y, w: w, h: h });
  rr(x, y, w, h, 4); rgba([0, 0, 0], 0.3); g.fill(); if (hot) { rr(x + 0.5, y + 0.5, w - 1, h - 1, 4); rgba(ACCENT, 0.5); g.set_line_width(1); g.stroke(); }
  var vw = text(value, x + 7, y + h / 2 + 3.5, F_MED, 10, dim ? FAINT : INK, 1, 0, 0);
  text(unit, x + 11 + vw, y + h / 2 + 3, F_BOLD, 7.5, dim ? FAINT : DIM, 1, 0, 1);
}
function iconButton(id, x, y, w, h, draw) {
  var hot = hover === id; R.push({ id: id, kind: 'button', x: x, y: y, w: w, h: h });
  rr(x, y, w, h, 4); rgba([1, 1, 1], hot ? 0.1 : 0.045); g.fill();
  rgba(hot ? INK : DIM, 1); g.set_line_width(1.4); g.set_line_cap('round'); draw(x + w / 2, y + h / 2);
}
function chevron(cx, cy, d, hot) { g.new_path(); g.move_to(cx - d * 2, cy - 3.5); g.line_to(cx + d * 2, cy); g.line_to(cx - d * 2, cy + 3.5); rgba(hot ? ACCENT : DIM, 1); g.set_line_width(1.4); g.set_line_cap('round'); g.stroke(); }
function arrow(cx, cy, d) { g.new_path(); g.move_to(cx - d * 4, cy); g.line_to(cx + d * 4, cy); g.move_to(cx + d * 1, cy - 3); g.line_to(cx + d * 4, cy); g.line_to(cx + d * 1, cy + 3); g.stroke(); }

var spin = 0;
function stsMark(cx, cy, size, angle) {
  var ca = Math.cos(angle), sa = Math.sin(angle), px = function (u, v) { var X = (u - 0.5) * size, Y = (v - 0.5) * size; return [cx + X * ca - Y * sa, cy + X * sa + Y * ca]; };
  g.new_path();
  for (var i = 0; i < STS_MARK.length; i++) {
    var c = STS_MARK[i], a1, a2, a3;
    if (c[0] === 'M') { a1 = px(c[1], c[2]); g.move_to(a1[0], a1[1]); }
    else if (c[0] === 'L') { a1 = px(c[1], c[2]); g.line_to(a1[0], a1[1]); }
    else if (c[0] === 'C') { a1 = px(c[1], c[2]); a2 = px(c[3], c[4]); a3 = px(c[5], c[6]); g.curve_to(a1[0], a1[1], a2[0], a2[1], a3[0], a3[1]); }
    else g.close_path();
  }
}
function markFill(cx, cy, size) { var p = g.pattern_create_linear(cx - size / 2, cy - size / 2, cx + size / 2, cy + size / 2); p.add_color_stop_rgba(0, MARK_A[0], MARK_A[1], MARK_A[2], 1); p.add_color_stop_rgba(1, MARK_B[0], MARK_B[1], MARK_B[2], 1); g.set_source(p); }
function logo(x, y, word) {
  var cx = x + 11, cy = y + 11.5, size = 22.5;
  R.push({ id: 'logo', kind: 'button', x: x - 4, y: y - 4, w: 138, h: 28 });
  if (noteFlash > 0.02) { stsMark(cx, cy, size * (1.06 + 0.12 * (1 - noteFlash)), spin); rgba(ACCENT, 0.3 * noteFlash); g.fill(); }
  stsMark(cx, cy, size, spin); markFill(cx, cy, size); g.fill();
  // wordmark
  var tx = x + 28, by = y + 17.5;
  var w1 = text('STS', tx, by, F_LIGHT, 15, INK, 0.95, 0, 1.2);
  rr(tx + w1 + 2.5, by - 6.2, 5, 2.2, 1.1); rgba(ACCENT, 0.9); g.fill();
  var ax = tx + w1 + 10, lg = g.pattern_create_linear(ax, 0, ax + 44, 0); lg.add_color_stop_rgba(0, ACCENT[0], ACCENT[1], ACCENT[2], 1); lg.add_color_stop_rgba(1, WORD_B[0], WORD_B[1], WORD_B[2], 1);
  rgba(ACCENT, 0.08 + 0.3 * noteFlash); [[-0.7, 0], [0.7, 0], [0, -0.7], [0, 0.7]].forEach(function (d) { text(word, ax + d[0], by + d[1], F_BOLD, 15, null, 1, 0, 1.4); });
  g.set_source(lg); var wA = text(word, ax, by, F_BOLD, 15, null, 1, 0, 1.4);
  text('v' + VERSION.split('.').slice(0, 2).join('.'), ax + wA + 5, by - 0.5, F_BOLD, 7.5, DIM, 1, 0, 0.6);
}
function fit(t, maxw, f, size, track) {
  font(f, size); var wOf = function (q) { return g.text_measure(q)[0] + track * Math.max(0, q.length - 1); };
  if (wOf(t) <= maxw) return t; while (t.length > 1 && wOf(t + '…') > maxw) t = t.slice(0, -1); return t + '…';
}
// the browser, over the display: bank tabs, a two-column list, actions
function selector(id, x, y, w, h, label, col) {
  var hot = hover === id + ':prev' || hover === id + ':next' || hover === id;
  R.push({ id: id + ':prev', kind: 'gsel', key: id, d: -1, x: x, y: y, w: 18, h: h }, { id: id + ':next', kind: 'gsel', key: id, d: 1, x: x + w - 18, y: y, w: 18, h: h }, { id: id, kind: 'gsel', key: id, d: 1, x: x + 18, y: y, w: w - 36, h: h });
  rr(x, y, w, h, h / 2); rgba(hot ? col : [0, 0, 0], hot ? 0.12 : 0.3); g.fill();
  chevron(x + 10, y + h / 2, -1, hover === id + ':prev'); chevron(x + w - 10, y + h / 2, 1, hover === id + ':next');
  text(fit(label, w - 34, F_BOLD, h < 18 ? 7.5 : 8, 0.9), x + w / 2, y + h / 2 + 3, F_BOLD, h < 18 ? 7.5 : 8, col, 1, 0.5, 0.9);
}
function hz(f) { return f >= 1000 ? (f / 1000).toFixed(f >= 10000 ? 1 : 2) + ' kHz' : Math.round(f) + ' Hz'; }
function noteName(n) { n = Math.round(n); return NAMES[((n % 12) + 12) % 12] + (Math.floor(n / 12) - 2); }

//
// STS-J8 — the keyboard brain: which of the eight voices plays which key, on which layer.
//   key modes   WHOLE: every key plays UPPER on all eight voices · DUAL: every key plays both layers (voices 1–4
//               UPPER, 5–8 LOWER) · SPLIT: keys below the split point play LOWER (5–8), the others UPPER (1–4)
//   assign      SOLO: one voice per layer, the last key, legato (no new attack while a key is held; the older key
//               comes back when the newer one is let go) · UNISON: all the layer's voices shared among the held keys ·
//               POLY 1: the voices in turn, a released note rings on under the next one · POLY 2: the next note
//               takes the voice just released, so its tail is cut
//   HOLD (per layer) keeps the released keys sounding until it is switched off.
// io: { get(k) → the parameter's value, write(i, [note, vel, gate, layer]) (no new attack), trigger(i, […]) (a new
// attack), active(i) → the voice still sounds, set(name, v) → an engine parameter }
function j8Brain(io) {
  var NV = 8, clock = 0, V = [], held = [[], []], phys = [{}, {}], i;
  for (i = 0; i < NV; i++) V.push({ note: -1, vel: 0, gate: 0, lay: 0, at: 0, off: 0 });
  function pool(lay) { return Math.round(io.get('kmode')) === 0 ? [0, 1, 2, 3, 4, 5, 6, 7] : (lay ? [4, 5, 6, 7] : [0, 1, 2, 3]); }
  function assign() { return Math.round(io.get('assign')); }
  function put(v, attack) { var x = V[v], row = [x.note < 0 ? 60 : x.note, x.vel, x.gate, x.lay]; if (attack) io.trigger(v, row); else io.write(v, row); }
  function start(v, note, vel, lay) { V[v].note = note; V[v].vel = vel; V[v].gate = 1; V[v].lay = lay; V[v].at = ++clock; put(v, true); }
  function stop(v) { if (V[v].gate) { V[v].gate = 0; V[v].off = ++clock; put(v, false); } }
  function layersOf(note) { var m = Math.round(io.get('kmode')); return m === 0 ? [0] : (m === 1 ? [0, 1] : [note < Math.round(io.get('split')) ? 1 : 0]); }
  // the engine's share: unison detune and its level, only while UNISON is on
  function mode() { var u = assign() === 1; io.set('udet', u ? io.get('udet') / 100 : 0); }
  function uniLevel(lay) { var p = pool(lay), n = Math.max(1, held[lay].length), per = Math.max(1, Math.floor(p.length / n)); return Math.pow(per, -0.3); }
  function unison(lay, attack) {
    var p = pool(lay), keys = held[lay].slice(-p.length), j;
    if (!keys.length) { for (j = 0; j < p.length; j++) stop(p[j]); return; }
    io.set('ugain', uniLevel(lay));
    for (j = 0; j < p.length; j++) { var k = keys[j % keys.length], v = p[j];
      if (attack || !V[v].gate) start(v, k.n, k.v, lay); else if (V[v].note !== k.n) { V[v].note = k.n; put(v, false); } }
  }
  function solo(lay, wasHeld) {
    var v = pool(lay)[0], keys = held[lay];
    if (!keys.length) { stop(v); return; }
    var k = keys[keys.length - 1];
    if (wasHeld && V[v].gate) { V[v].note = k.n; put(v, false); } else start(v, k.n, k.v, lay);
  }
  function polyOn(lay, n, vel) {
    var p = pool(lay), v = -1, j, a2 = assign() === 3;
    for (j = 0; j < p.length && v < 0; j++) if (V[p[j]].note === n && V[p[j]].lay === lay && (V[p[j]].gate || io.active(p[j]))) v = p[j];   // the same key again
    if (v < 0 && a2) { for (j = 0; j < p.length; j++) if (!V[p[j]].gate && (v < 0 || V[p[j]].off > V[v].off)) v = p[j]; }           // POLY 2: the voice let go last
    if (v < 0) { for (j = 0; j < p.length; j++) if (!V[p[j]].gate && !io.active(p[j]) && (v < 0 || V[p[j]].off < V[v].off)) v = p[j]; }   // a silent voice, the longest idle
    if (v < 0) { for (j = 0; j < p.length; j++) if (!V[p[j]].gate && (v < 0 || V[p[j]].off < V[v].off)) v = p[j]; }               // else the oldest tail
    if (v < 0) { v = p[0]; for (j = 1; j < p.length; j++) if (V[p[j]].at < V[v].at) v = p[j]; }                                    // else the oldest held note
    start(v, n, vel, lay);
  }
  function polyOff(lay, n) { var p = pool(lay); for (var j = 0; j < p.length; j++) if (V[p[j]].gate && V[p[j]].note === n && V[p[j]].lay === lay) stop(p[j]); }
  function down(lay, n, vel) {
    var was = held[lay].length > 0, a = assign();
    held[lay] = held[lay].filter(function (k) { return k.n !== n; }); held[lay].push({ n: n, v: vel });
    io.set('ugain', a === 1 ? uniLevel(lay) : 1);
    if (a === 0) solo(lay, was); else if (a === 1) unison(lay, true); else polyOn(lay, n, vel);
  }
  function up(lay, n) {
    var a = assign(); held[lay] = held[lay].filter(function (k) { return k.n !== n; });
    if (a === 0) solo(lay, true); else if (a === 1) unison(lay, false); else polyOff(lay, n);
  }
  return {
    voices: V,
    noteOn: function (n, vel) { mode(); layersOf(n).forEach(function (lay) { phys[lay][n] = 1; down(lay, n, vel); }); },
    noteOff: function (n) { [0, 1].forEach(function (lay) { if (!phys[lay][n]) return; delete phys[lay][n]; if (io.get(lay ? 'l_hold' : 'u_hold') > 0.5) return; up(lay, n); }); },
    /** HOLD switched off: let go of every key no finger is on */
    holdChanged: function (lay) { if (io.get(lay ? 'l_hold' : 'u_hold') > 0.5) return; held[lay].slice().forEach(function (k) { if (!phys[lay][k.n]) up(lay, k.n); }); },
    /** a change of key mode or assign mode: everything off, the engine's share refreshed */
    reset: function () { held = [[], []]; phys = [{}, {}]; for (var j = 0; j < NV; j++) stop(j); mode(); io.set('ugain', 1); },
    allOff: function () { held = [[], []]; phys = [{}, {}]; for (var j = 0; j < NV; j++) stop(j); },
  };
}

//
// STS-J8 — the whole device face + brain (one embedded v8ui), drawn with the STS kit.
// Injected by the build: VERSION, STS_MARK, Q (the engine's layout), PARAMS, LAYER_KEYS and the switch labels.
// The Live parameters stay as hidden live.* objects; this script draws every control, edits them through those
// objects, forwards them to gen~ (value × scale + off), plays MIDI through the keyboard brain (key
// modes, assign modes, HOLD), writes the voice table and animates the display from the engine's meter buffer.
// Every sound parameter exists for both layers; the SYNTH page shows the one PANEL selects.
//
// Messages in:  bufnames <meter> <voice table> <pattern> · tplay <0/1> · midinote <pitch> <velocity> · bend <value> · cc <number> <value>
// Messages out: outlet 0 <gen param> <value> (to gen~) · outlet 1 (the preset dialogs)

inlets = 1;
outlets = 2;
var PATCHER = this.patcher;
mgraphics.init();
mgraphics.relative_coords = 0;
mgraphics.autofill = 0;

// STS-J8's colours in the family: salmon (its accent), silver (the second colour), peach for the LOWER layer
var SALMON = [1.0, 0.52, 0.42], SILVER = [0.8, 0.83, 0.88], PEACH = [1.0, 0.8, 0.68], ROSE = [1.0, 0.4, 0.46];
var COBALT = SALMON, ICE = SILVER, SKY = PEACH;   // the names the shared pages draw with
ACCENT = SALMON; MARK_A = SALMON; MARK_B = PEACH; WORD_B = [1.0, 0.84, 0.76];
var PRODUCT = PRODUCT || 'STS-J8';

// ==== brain =============================================================================================
var vals = {}, spec = {}, buf = { meter: null, vt: null, pat: null }, listeners = [];
var NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
PARAMS.forEach(function (p) { vals[p.k] = p.init; spec[p.k] = p; });
function LK(k) { return (vals.panel > 0.5 ? 'l_' : 'u_') + k; }
var B = j8Brain({
  get: function (k) { return vals[k]; },
  set: function (k, v) { outlet(0, k, v); },
  active: function (i) { if (!buf.meter) return false; var e = buf.meter.peek(1, Q.M_VOICE + i * Q.M_VSTRIDE, 1); e = Array.isArray(e) ? e[0] : e; return e > 0.00001; },
  write: function (i, r) { if (buf.vt) { buf.vt.poke(1, i * Q.VT_STRIDE, [r[0], r[1], r[2]]); buf.vt.poke(1, i * Q.VT_STRIDE + 4, r[3]); } },
  trigger: function (i, r) { if (buf.vt) { var t = buf.vt.peek(1, i * Q.VT_STRIDE + 3, 1); t = Array.isArray(t) ? t[0] : t; buf.vt.poke(1, i * Q.VT_STRIDE, [r[0], r[1], r[2], (t | 0) + 1, r[3]]); } noteFlash = 1; },
});
function bufnames(m, v, pt) {
  buf.meter = new Buffer(m); outlet(0, 'meter', m);
  buf.vt = new Buffer(v); outlet(0, 'vtab', v);
  for (var i = 0; i < Q.VOICES; i++) buf.vt.poke(1, i * Q.VT_STRIDE, [60, 0, 0, 0, 0]);
  if (pt) { buf.pat = new Buffer(pt); outlet(0, 'pat', pt); }
  attach(); PARAMS.forEach(function (q) { forward(q); }); B.reset(); writePattern(); writeArp(); seqVoices(); startPresets();
  mgraphics.redraw();
}
function changed(k) {
  if (k === 'kmode' || k === 'assign') B.reset();
  else if (k === 'u_hold') B.holdChanged(0); else if (k === 'l_hold') B.holdChanged(1);
  else if (k === 'udet') outlet(0, 'udet', Math.round(vals.assign) === 1 ? vals.udet / 100 : 0);
  seqParam(k);
}
function attach() {
  if (listeners.length) return;
  PARAMS.forEach(function (p) { listen('g_' + p.k, function (v) { var was = vals[p.k]; vals[p.k] = v; forward(p); if (was !== v) changed(p.k); dirty = true; }); });
  attachSteps();
}
function listen(name, fn) {
  var obj = PATCHER ? PATCHER.getnamed(name) : null; if (!obj) return;
  listeners.push(new MaxobjListener(obj, function (d) { fn(Array.isArray(d.value) ? d.value[0] : d.value); }));
  var v = obj.getvalueof(); fn(Array.isArray(v) ? v[0] : v);
}
function forward(p) { if (!p.gen) return; var v = vals[p.k]; outlet(0, p.gen, v * (p.scale === undefined ? 1 : p.scale) + (p.off || 0)); }
/** set a Live parameter (through its object, so Live records automation and undo) */
function setVal(k, v) {
  var p = spec[k]; v = p.type === 'enum' ? Math.max(0, Math.min(p.e.length - 1, Math.round(v))) : Math.max(p.min, Math.min(p.max, v));
  if (p.unit === 'int' || p.unit === 'note' || p.unit === 'st') v = Math.round(v);
  var obj = PATCHER ? PATCHER.getnamed('g_' + k) : null;
  if (obj) obj.message('float', v); else { var was = vals[k]; vals[k] = v; forward(p); if (was !== v) changed(k); }
  dirty = true;
}
/** in SPLIT, the keys on the other side of the split point from the sequencer's layer play as usual */
function midinote(n, v) { if (v > 0) B.noteOn(n, v / 127); else B.noteOff(n); }
/** pitch bend: 0..127 (MSB) or 0..16383 → −1..1 (the engine scales it by its two ranges) */
function bend(v) { var c = v > 127 ? (v - 8192) / 8192 : (v - 64) / 64; outlet(0, 'bend', Math.max(-1, Math.min(1, c))); }
function cc(n, v) { if (n === 1) outlet(0, 'wheel', v / 127); else if (n === 64) { } else if ((n === 123 || n === 120) && v === 0) B.allOff(); }
var liveReady = false;
function liveready() { liveReady = true; }

// ==== help ==============================================================================================
var lastInfo = '';
var INFO = {
  w1: 'VCO 1: triangle, sawtooth, pulse (its width from PW) or square.', r1: "VCO 1 range in feet: 16' lowest, 2' highest.",
  w2: 'VCO 2: sine, sawtooth, pulse or noise.', tn2: 'VCO 2 against VCO 1, −12 … +24 semitones.', fn2: 'VCO 2 fine tune, ±50 cents: a little apart from VCO 1 is the classic thick sound.',
  low2: 'VCO 2 leaves the keyboard and runs slow: a second modulator through CROSS MOD.', sync: 'Hard sync: 2 → 1 makes VCO 2 restart with VCO 1 (move VCO 2\'s tune for the tearing sound); 1 → 2 the other way.',
  xmod: 'Cross modulation: VCO 2 bends VCO 1\'s frequency — bells, clangs, growl.', vmix: 'The balance between VCO 1 and VCO 2 (both full in the middle).',
  pwm: 'Pulse width: a square at 0, a thin pulse at 100 — by hand, or how far the LFO / ENV 1 moves it.', pwms: 'What moves the pulse width: ENV 1, your hand, or the LFO.',
  plfo: 'LFO on the pitch (vibrato). The mod wheel adds its own share.', penv: 'ENV 1 on the pitch, either way.', pdst: 'Which oscillator the LFO and ENV 1 bend: VCO 2, both, or VCO 1.',
  hpf: 'High-pass, one pole: thins the sound from below.', cut: 'Low-pass cutoff. The knob\'s frequency is where the resonance sits.', res: 'Resonance: the peak grows and the bass steps back; it never takes over on its own.',
  slope: '24 dB (four stages) or 12 dB (two): darker and rounder, or brighter and more open.', fenv: 'How far the envelope opens the filter.', fenvs: 'Which envelope moves the filter.',
  flfo: 'LFO on the cutoff.', fkbd: 'How far the cutoff follows the keys.', vlev: 'The layer\'s level.', vlfo: 'LFO on the level (tremolo).',
  e1a: 'ENV 1 attack.', e1d: 'ENV 1 decay.', e1s: 'ENV 1 sustain level.', e1r: 'ENV 1 release.', e1kf: 'ENV 1 gets shorter up the keyboard.', e1pol: 'ENV 1 upside down.',
  e2a: 'ENV 2 attack.', e2d: 'ENV 2 decay.', e2s: 'ENV 2 sustain level.', e2r: 'ENV 2 release.', e2kf: 'ENV 2 gets shorter up the keyboard.',
  lfow: 'The LFO\'s shape: sine, falling ramp, square or random.', lfor: 'LFO rate, 0.05 – 30 Hz.', lfod: 'The LFO fades in after the first key (up to 5 s).',
  glide: 'Portamento time for this layer.', velf: 'Velocity on the filter.', vela: 'Velocity on the level.', tr: 'Transposes this layer, ±2 octaves.', hold: 'Keeps this layer\'s keys sounding after you let go.',
  kmode: 'WHOLE: every key plays UPPER on eight voices. DUAL: every key plays both layers, four voices each. SPLIT: LOWER below the split point, UPPER above.',
  assign: 'SOLO: one voice, legato. UNISON: all voices on the keys you hold. POLY 1: a released note rings on under the next. POLY 2: the next note cuts it.',
  split: 'Where the keyboard divides in SPLIT.', panel: 'Which layer the SYNTH page shows and edits.', udet: 'How far the voices spread their tuning in UNISON.', bal: 'The balance between UPPER and LOWER.',
  age: 'Each of the eight voices has its own small differences (tuning, pulse width, cutoff, envelope times) and drifts slowly: 0 = all the same, 100 = an old instrument.',
  spread: 'Places the eight voices across the stereo field.', vol: 'Output level (50 % = 0 dB, up to +12 dB for quiet single-voice sounds).', tune: 'Master tune, ±1 semitone.',
  bendv: 'Pitch bend range in semitones.', bendf: 'Pitch bend on the cutoff.', wvco: 'How much vibrato the mod wheel brings in.', wvcf: 'How much the mod wheel moves the cutoff with the LFO.',
  cho: 'Chorus: I slow and deep, II faster and lighter.', dlyon: 'Delay, in time with Live\'s tempo.', dlydiv: 'The echo\'s note value.', dlyfb: 'How many echoes.', dlymix: 'How loud the echoes are.',
  dlytone: 'Darker or brighter echoes.', dlypp: 'Echoes bounce left and right.', revon: 'Reverb.', revsize: 'The reverb\'s length.', revdamp: 'How soon the highs fade.', revmix: 'How much reverb you hear.',
};
function baseKey(k) { return /^[ul]_/.test(k) ? k.slice(2) : k; }
function setInfo(id) {
  var k = !id ? '' : /^(k|sw|st):/.test(id) ? id.split(':')[1] : '';
  var t = spec[k] ? [spec[k].n, INFO[baseKey(k)] || ''] : ['STS-J8', 'Eight voices, two layers. Drag knobs and faders (Shift = fine, double-click = reset). UPPER / LOWER chooses the layer the panel shows. On the display, drag the handle: sideways for cutoff, up and down for resonance.'];
  if (id === 'flt') t = ['Filter', 'Drag the handle: sideways for CUTOFF, up and down for RESONANCE.'];
  if (/^page:/.test(id || '')) t = ['Pages', 'SYNTH: the layer\'s sound. PLAY: key modes, voices, performance. FX: chorus, delay, reverb. SEQ: the generator, the 16-step sequencer and the arpeggiator. The display stays in view.'];
  var si = seqInfo(id); if (si) t = si; else if (id && (id.indexOf('p:') === 0 || id.indexOf('br:') === 0)) t = BANK_INFO;
  if (t[0] + t[1] === lastInfo) return; lastInfo = t[0] + t[1];
  try { box.message('annotation_name', t[0]); box.message('annotation', t[1]); } catch (e) { }
}

// ==== animation state ====================================================================================
var W = 1706, H = 169, dirty = true, R = [], hover = null, drag = null, about = false, page = 0;
var shown = {}; PARAMS.forEach(function (p) { shown[p.k] = p.init; });
var eng = { fs: 48000, active: 0, lfo: [0, 0], v: [] }, scope = [], noteFlash = 0, dispFc = 2000, overlay = { text: '', label: '', a: 0 }, spin = 0;
for (var ev = 0; ev < 8; ev++) eng.v.push({ env: 0, pitch: 60, fco: 7, gate: 0, lay: 0 });
function readEngine() {
  if (!buf.meter) return;
  var h = buf.meter.peek(1, 0, Q.SCOPE); if (!Array.isArray(h)) return;
  for (var i = 0; i < Q.VOICES; i++) { var b = Q.M_VOICE + i * Q.M_VSTRIDE; eng.v[i] = { env: h[b], pitch: h[b + 1], fco: h[b + 2], gate: h[b + 3], lay: h[b + 4] }; }
  readSeq(h);
  eng.fs = h[Q.M_FS] || 48000; eng.active = h[Q.M_ACTIVE]; eng.lfo = [h[Q.M_LFOU], h[Q.M_LFOL]];
  var raw = buf.meter.peek(1, Q.SCOPE, Q.SCOPE_LEN);
  if (Array.isArray(raw)) { var pos = h[Q.M_SCPOS] | 0; scope = []; for (var j = 0; j < Q.SCOPE_LEN; j++) scope.push(raw[(pos + 1 + j) % Q.SCOPE_LEN]); }
}
function cutHz(v) { return 16 * Math.pow(2, v / 100 * 10.3); }
/** the loudest voice of the shown layer (the display follows its cutoff) */
function leadVoice() { var lay = vals.panel > 0.5 ? 1 : 0, b = -1; for (var i = 0; i < 8; i++) if (eng.v[i].env > 0.002 && Math.round(eng.v[i].lay) === lay && (b < 0 || eng.v[i].env > eng.v[b].env)) b = i; return b; }
function tick() {
  readEngine();
  var moving = false;
  PARAMS.forEach(function (p) { var d = vals[p.k] - shown[p.k], span = p.type === 'enum' ? 1 : p.max - p.min; if (Math.abs(d) > 1e-3 * span) { shown[p.k] += d * 0.38; moving = true; } else shown[p.k] = vals[p.k]; });
  if (noteFlash > 0.004) { noteFlash *= 0.86; moving = true; } else noteFlash = 0;
  var lv = leadVoice(), tgt = lv >= 0 ? Math.min(20000, 16 * Math.pow(2, eng.v[lv].fco)) : cutHz(vals[LK('cut')]);
  var nf = dispFc * Math.pow(Math.max(16, tgt) / dispFc, 0.5); if (Math.abs(Math.log(nf / dispFc)) > 0.002) moving = true; dispFc = nf;
  if (!drag && overlay.a > 0.004) { overlay.a *= 0.9; moving = true; } else if (!drag) overlay.a = 0;
  if (seqTick()) moving = true;
  if (eng.active > 0) spin += 0.006;
  if (eng.active > 0 || moving || dirty) { dirty = false; mgraphics.redraw(); }
}
var task = new Task(tick, this); task.interval = 40; task.repeat();

// ==== formatting ========================================================================================
function secs(t) { return t < 1 ? Math.round(t * 1000) + ' ms' : t.toFixed(t < 10 ? 2 : 1) + ' s'; }
function fmt(k, v) {
  var p = spec[k], b = baseKey(k);
  if (p && p.type === 'enum') return p.e[Math.round(v)];
  if (b === 'cut') return hz(cutHz(v));
  if (b === 'hpf') return v < 0.5 ? 'OFF' : hz(8 + 2400 * Math.pow(v / 100, 3));
  if (b === 'e1a' || b === 'e2a') return secs(0.001 * Math.pow(5000, v / 100));
  if (b === 'e1d' || b === 'e1r' || b === 'e2d' || b === 'e2r') return secs(0.002 * Math.pow(7500, v / 100));
  if (b === 'lfor') { var f = 0.05 * Math.pow(600, v / 100); return (f < 10 ? f.toFixed(2) : f.toFixed(1)) + ' Hz'; }
  if (b === 'lfod') return v < 0.5 ? 'OFF' : secs(5 * (v / 100) * (v / 100));
  if (b === 'glide') return v < 0.5 ? 'OFF' : secs(0.003 + 1.2 * (v / 100) * (v / 100));
  if (b === 'tn2' || b === 'tr') return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(Math.round(v)) + ' st';
  if (b === 'fn2') return (v > 0.5 ? '+' : v < -0.5 ? '−' : '') + Math.abs(v / 2).toFixed(0) + ' ct';
  if (b === 'tune') return (v > 0.5 ? '+' : v < -0.5 ? '−' : '') + Math.abs(Math.round(v)) + ' ct';
  if (b === 'bendv') return '±' + Math.round(v) + ' st';
  if (b === 'split') return noteName(v);
  if (b === 'udet') return '±' + Math.round(v * v / 200) + ' ct';
  if (b === 'bal') return Math.abs(v - 50) < 1 ? 'EQUAL' : v < 50 ? 'UPPER ' + Math.round(100 - v) : 'LOWER ' + Math.round(v);
  if (b === 'vol') { if (v < 0.5) return '−∞ dB'; var dbv = 40 * Math.log(v / 50) / Math.LN10; return (dbv > 0.05 ? '+' : dbv < -0.05 ? '−' : '') + Math.abs(dbv).toFixed(1) + ' dB'; }
  if (p && p.min < 0) return (v > 0.5 ? '+' : v < -0.5 ? '−' : '') + Math.abs(Math.round(v)) + '%';
  return Math.round(v) + '%';
}

// ==== controls ===========================================================================================
// The grid shared with the family: big knobs (r 20) on row A, small ones (r 12.5) on row B, labels on y 100 and
// y 156, a hairline between the rows, header switches on y 11.
var LABEL_A = 100, LABEL_B = 156, RULE_Y = 108.5, SMALL = 12.5, PX = 364;
function cyA(r) { return LABEL_A - 15 - r; }
function cyB(r) { return LABEL_B - 15 - r; }
function rowRule(x, w) { g.new_path(); g.move_to(x + 14, RULE_Y); g.line_to(x + w - 14, RULE_Y); rgba([1, 1, 1], 0.05); g.set_line_width(1); g.stroke(); }
/** a vertical fader: a slot, a lit level, a flat cap; drags like a knob */
function fader(k, cx, label, col) {
  var p = spec[k], t = clamp01((shown[k] - p.min) / (p.max - p.min)), id = 'k:' + k, hot = hover === id || (drag && drag.id === id);
  var top = 38, bot = 138, cy = bot - t * (bot - top);
  R.push({ id: id, kind: 'knob', k: k, x: cx - 13, y: top - 8, w: 26, h: bot - top + 32 });
  rr(cx - 1.5, top, 3, bot - top, 1.5); rgba([1, 1, 1], hot ? 0.1 : 0.06); g.fill();
  if (t > 0.003) { g.new_path(); g.move_to(cx, bot); g.line_to(cx, cy); glowStroke(col, hot ? 1 : 0.9, 2.4); }
  for (var i = 0; i <= 10; i++) { var ty = Math.round(bot - (i / 10) * (bot - top)) + 0.5; g.new_path(); g.move_to(cx + 7, ty); g.line_to(cx + (i % 5 ? 9.5 : 11.5), ty); rgba([1, 1, 1], i % 5 ? 0.08 : 0.16); g.set_line_width(1); g.stroke(); }
  rr(cx - 9, cy - 5, 18, 10, 3); vgrad(cy - 5, cy + 5, [[0, [hot ? 0.33 : 0.28, hot ? 0.34 : 0.29, hot ? 0.37 : 0.32], 1], [1, [0.14, 0.145, 0.16], 1]]); g.fill();
  g.new_path(); g.move_to(cx - 6, cy + 0.5); g.line_to(cx + 6, cy + 0.5); rgba(hot ? col : INK, 0.9); g.set_line_width(1.2); g.stroke();
  if (hot) text(fmt(k, vals[k]), cx, LABEL_B, F_MED, 9, col, 1, 0.5, 0.3);
  else text(label, cx, LABEL_B, F_BOLD, 7.5, DIM, 1, 0.5, 1.1);
}
/** a stepped rotary switch: a tick per position (the current one lit), the setting written under it while hot */
function rotary(k, cx, cy, r, label, col) {
  var p = spec[k], n = p.e.length, v = Math.round(vals[k]), id = 'st:' + k, hot = hover === id || (drag && drag.id === id);
  R.push({ id: id, kind: 'step', k: k, x: cx - r - 8, y: cy - r - 8, w: 2 * r + 16, h: 2 * r + 26 });
  for (var i = 0; i < n; i++) {
    var a = A0 + (SWEEP * i) / (n - 1), tx = cx + Math.cos(a) * (r + 5), ty = cy + Math.sin(a) * (r + 5);
    if (i === v) { g.new_path(); g.arc(tx, ty, 3.4, 0, 2 * Math.PI); rgba(col, 0.25); g.fill(); }
    g.new_path(); g.arc(tx, ty, i === v ? 1.9 : 1.2, 0, 2 * Math.PI); rgba(i === v ? col : [1, 1, 1], i === v ? 1 : hot ? 0.36 : 0.22); g.fill();
  }
  var a2 = A0 + (SWEEP * shown[k]) / (n - 1);
  vgrad(cy - r, cy + r, [[0, [hot ? 0.25 : 0.21, hot ? 0.255 : 0.215, hot ? 0.28 : 0.235], 1], [1, [0.115, 0.12, 0.135], 1]]);
  g.new_path(); g.arc(cx, cy, r, 0, 2 * Math.PI); g.fill();
  g.new_path(); g.move_to(cx + Math.cos(a2) * r * 0.3, cy + Math.sin(a2) * r * 0.3); g.line_to(cx + Math.cos(a2) * r * 0.8, cy + Math.sin(a2) * r * 0.8); g.set_line_cap('round'); rgba(col, 1); g.set_line_width(2); g.stroke();
  var ly = cy + r + 15;
  if (hot) text(p.e[v].toUpperCase(), cx, ly, F_MED, 9, col, 1, 0.5, 0.3); else text(label, cx, ly, F_BOLD, 7.5, DIM, 1, 0.5, 1.2);
}
function hdr(id, k, x, w, labels, col) { segmented(id, k, x, 11, w, 16, labels, col || SILVER); }
function meterBar(x, v, col) { var lv = clamp01(v); rr(x, 38, 3, 100, 1.5); rgba([1, 1, 1], 0.05); g.fill(); if (lv > 0.003) { rr(x, 138 - lv * 100, 3, lv * 100, 1.5); rgba(col, 0.8); g.fill(); } }
/** a slide switch (an effect on / off) */
function slideSwitch(key, x, y) {
  var on = vals[key] > 0.5, id = 'sw:' + key, t = clamp01(shown[key]), tw = 30, th = 14;
  R.push({ id: id, kind: 'toggle', extra: key, x: x - 4, y: y - 3, w: tw + 8, h: th + 6 });
  rr(x, y, tw, th, th / 2); rgba([0, 0, 0], 0.5); g.fill();
  if (t > 0.01) { rr(x, y, tw, th, th / 2); vgrad(y, y + th, [[0, ACCENT, t], [1, mix(ACCENT, [0, 0, 0], 0.22), t]]); g.fill(); if (on) { rr(x, y, tw, th, th / 2); glowStroke(ACCENT, 0.4, 1); } }
  g.new_path(); g.arc(x + th / 2 + t * (tw - th), y + th / 2, th / 2 - 1.8, 0, 2 * Math.PI); rgba(mix([0.5, 0.51, 0.55], [0.92, 0.96, 1], t), 1); g.fill();
}
function layCol() { return vals.panel > 0.5 ? PEACH : SALMON; }

// ---- SYNTH: the shown layer, left to right in the classic panel's order -----------------------------------
function synthPage() {
  var C = layCol(), x = PX, w, c;
  // the layer switch
  w = 66; stsSection(x, w, 'LAYER');
  ['UPPER', 'LOWER'].forEach(function (nm, i) { var on = Math.round(vals.panel) === i, id = 'lay:' + i, y = 40 + i * 30, col = i ? PEACH : SALMON;
    R.push({ id: id, kind: 'layer', n: i, x: x + 6, y: y, w: w - 12, h: 24 }); stsKey(x + 6, y, w - 12, 24, on, col, hover === id); stsLed(x + 15, y + 12, on, col);
    text(nm, x + 22, y + 15, F_BOLD, 7.5, on ? INK : DIM, 1, 0, 0.8); });
  text(spec.kmode.e[Math.round(vals.kmode)].toUpperCase(), x + w / 2, 122, F_BOLD, 7.5, C, 1, 0.5, 1.2);
  text(spec.assign.e[Math.round(vals.assign)].toUpperCase(), x + w / 2, 136, F_BOLD, 7.5, DIM, 1, 0.5, 1.2);
  x += w + 6;
  w = 100; c = x + 50; stsSection(x, w, 'LFO', C);
  rotary(LK('lfow'), x + 30, cyA(14), 14, 'WAVE', C); knob(LK('lfor'), x + 74, cyA(16), 16, 'RATE', C);
  rowRule(x, w); knob(LK('lfod'), x + 30, cyB(SMALL), SMALL, 'DELAY', SILVER); stsLed(x + 74, 132, eng.lfo[vals.panel > 0.5 ? 1 : 0] > 0, C);
  x += w + 6;
  w = 150; stsSection(x, w, 'VCO MOD', C); hdr('sw:' + LK('pdst'), LK('pdst'), x + 76, 68, ['2', '1+2', '1']);
  knob(LK('plfo'), x + 38, cyA(18), 18, 'LFO', C); knob(LK('penv'), x + 108, cyA(18), 18, 'ENV 1', C);
  rowRule(x, w); knob(LK('pwm'), x + 28, cyB(SMALL), SMALL, 'PW', SILVER);
  segmented('sw:' + LK('pwms'), LK('pwms'), x + 54, 124, 90, 16, ['ENV', 'MAN', 'LFO'], SILVER); text('PW SOURCE', x + 99, LABEL_B, F_BOLD, 7.5, DIM, 1, 0.5, 1.2);
  x += w + 6;
  w = 124; stsSection(x, w, 'VCO 1', C); hdr('sw:' + LK('r1'), LK('r1'), x + 54, 64, ['16', '8', '4', '2']);
  rotary(LK('w1'), x + 36, cyA(16), 16, 'WAVE', C); knob(LK('xmod'), x + 92, cyA(16), 16, 'X-MOD', C);
  rowRule(x, w); segmented('sw:' + LK('sync'), LK('sync'), x + 10, 124, w - 20, 16, ['OFF', '2→1', '1→2'], SILVER); text('SYNC', x + w / 2, LABEL_B, F_BOLD, 7.5, DIM, 1, 0.5, 1.2);
  x += w + 6;
  w = 150; stsSection(x, w, 'VCO 2', C); stsLedSwitch('sw:' + LK('low2'), x + w - 62, 11, 56, 'LOW', vals[LK('low2')] > 0.5, SILVER, LK('low2'));
  rotary(LK('w2'), x + 36, cyA(16), 16, 'WAVE', C); knob(LK('tn2'), x + 104, cyA(20), 20, 'TUNE', C);
  rowRule(x, w); knob(LK('fn2'), x + 36, cyB(SMALL), SMALL, 'FINE', SILVER); knob(LK('vmix'), x + 104, cyB(SMALL), SMALL, 'MIX 1 · 2', SILVER);
  x += w + 6;
  w = 226; stsSection(x, w, 'HPF · VCF', C); hdr('sw:' + LK('slope'), LK('slope'), x + 80, 54, ['24', '12']); hdr('sw:' + LK('fenvs'), LK('fenvs'), x + 140, 80, ['ENV 1', 'ENV 2']);
  knob(LK('hpf'), x + 30, cyA(14), 14, 'HPF', SILVER); knob(LK('cut'), x + 92, cyA(20), 20, 'CUTOFF', C); knob(LK('res'), x + 158, cyA(20), 20, 'RESONANCE', C);
  rowRule(x, w); knob(LK('fenv'), x + 46, cyB(SMALL), SMALL, 'ENV', SILVER); knob(LK('flfo'), x + 113, cyB(SMALL), SMALL, 'LFO', SILVER); knob(LK('fkbd'), x + 180, cyB(SMALL), SMALL, 'KYBD', SILVER);
  x += w + 6;
  w = 78; stsSection(x, w, 'VCA', C); knob(LK('vlev'), x + w / 2, cyA(18), 18, 'LEVEL', C); rowRule(x, w); knob(LK('vlfo'), x + w / 2, cyB(SMALL), SMALL, 'LFO', SILVER);
  x += w + 6;
  w = 168; stsSection(x, w, 'ENV 1', C);
  stsLedSwitch('sw:' + LK('e1kf'), x + 60, 11, 48, 'KEY', vals[LK('e1kf')] > 0.5, SILVER, LK('e1kf')); stsLedSwitch('sw:' + LK('e1pol'), x + 112, 11, 50, 'INV', vals[LK('e1pol')] > 0.5, SILVER, LK('e1pol'));
  ['e1a', 'e1d', 'e1s', 'e1r'].forEach(function (k, j) { fader(LK(k), x + 26 + j * 36, 'ADSR'[j], C); });
  x += w + 6;
  w = 168; stsSection(x, w, 'ENV 2', C); stsLedSwitch('sw:' + LK('e2kf'), x + 60, 11, 48, 'KEY', vals[LK('e2kf')] > 0.5, SILVER, LK('e2kf'));
  ['e2a', 'e2d', 'e2s', 'e2r'].forEach(function (k, j) { fader(LK(k), x + 26 + j * 36, 'ADSR'[j], C); });
  var lv = leadVoice(); meterBar(x + w - 10, lv >= 0 ? eng.v[lv].env : 0, C);
}
// ---- PLAY: the keyboard, the voices, the performance controls ----------------------------------------------
function playPage() {
  var C = layCol(), x = PX, w;
  w = 330; stsSection(x, w, 'KEYBOARD'); hdr('sw:kmode', 'kmode', x + 96, 150, ['WHOLE', 'DUAL', 'SPLIT'], SALMON);
  segmented('sw:assign', 'assign', x + 14, 52, 196, 18, ['SOLO', 'UNISON', 'POLY 1', 'POLY 2'], SALMON); text('ASSIGN', x + 112, 86, F_BOLD, 7.5, DIM, 1, 0.5, 1.2);
  knob('split', x + 270, cyA(18), 18, 'SPLIT', SILVER);
  rowRule(x, w);
  stsLedSwitch('sw:u_hold', x + 14, 124, 96, 'HOLD UPPER', vals.u_hold > 0.5, SALMON, 'u_hold'); stsLedSwitch('sw:l_hold', x + 116, 124, 96, 'HOLD LOWER', vals.l_hold > 0.5, PEACH, 'l_hold');
  knob('bal', x + 270, cyB(SMALL), SMALL, 'BALANCE', SILVER);
  x += w + 6;
  w = 240; stsSection(x, w, 'VOICES');
  knob('age', x + 50, cyA(20), 20, 'AGE', SALMON); knob('spread', x + 120, cyA(20), 20, 'SPREAD', SALMON); knob('udet', x + 190, cyA(20), 20, 'UNISON DET', SALMON);
  rowRule(x, w);
  for (var i = 0; i < 8; i++) { var vx = x + 36 + i * 24, e = eng.v[i]; stsLed(vx, 128, e.env > 0.002, Math.round(e.lay) ? PEACH : SALMON); text('' + (i + 1), vx, 146, F_BOLD, 7.5, FAINT, 1, 0.5, 0); }
  text('VOICES', x + w / 2, LABEL_B + 4, F_BOLD, 7.5, DIM, 1, 0.5, 1.2);
  x += w + 6;
  w = 250; stsSection(x, w, (vals.panel > 0.5 ? 'LOWER' : 'UPPER') + ' · PLAY', C);
  knob(LK('glide'), x + 44, cyA(18), 18, 'PORTA', C); knob(LK('tr'), x + 124, cyA(18), 18, 'TRANSPOSE', C); knob(LK('vela'), x + 204, cyA(18), 18, 'VEL · VCA', C);
  rowRule(x, w); knob(LK('velf'), x + 204, cyB(SMALL), SMALL, 'VEL · VCF', SILVER);
  ['UPPER', 'LOWER'].forEach(function (nm, i2) { var on = Math.round(vals.panel) === i2, id = 'lay:' + i2, bx = x + 14 + i2 * 74; R.push({ id: id, kind: 'layer', n: i2, x: bx, y: 124, w: 70, h: 16 }); stsKey(bx, 124, 70, 16, on, i2 ? PEACH : SALMON, hover === id); stsLed(bx + 9, 132, on, i2 ? PEACH : SALMON); text(nm, bx + 17, 135, F_BOLD, 7.5, on ? INK : DIM, 1, 0, 0.8); });
  x += w + 6;
  w = 250; stsSection(x, w, 'BEND · WHEEL');
  knob('bendv', x + 62, cyA(18), 18, 'BEND · VCO', SALMON); knob('wvco', x + 188, cyA(18), 18, 'WHEEL · VCO', SALMON);
  rowRule(x, w); knob('bendf', x + 62, cyB(SMALL), SMALL, 'BEND · VCF', SILVER); knob('wvcf', x + 188, cyB(SMALL), SMALL, 'WHEEL · VCF', SILVER);
  x += w + 6;
  w = 150; stsSection(x, w, 'OUT'); knob('vol', x + w / 2, cyA(20), 20, 'VOLUME', SALMON); rowRule(x, w); knob('tune', x + w / 2, cyB(SMALL), SMALL, 'TUNE', SILVER);
}
// ---- FX: chorus, delay, reverb -----------------------------------------------------------------------------
function fxPanel(x, w, name, key, draw) {
  stsSection(x, w, name); slideSwitch(key, x + w - 42, 11);
  draw(x, w); rowRule(x, w);
  if (vals[key] < 0.5) { rr(x + 3, 34, w - 6, 127, 5); rgba([0.07, 0.078, 0.095], 0.55); g.fill(); }
}
function fxPage() {
  var x = PX, w = 230; stsSection(x, w, 'CHORUS');
  segmented('sw:cho', 'cho', x + 30, 56, 170, 22, ['OFF', 'I', 'II'], SALMON);
  rowRule(x, w);
  text(['no chorus', 'slow and deep', 'faster and lighter'][Math.round(vals.cho)].toUpperCase(), x + w / 2, 136, F_BOLD, 7.5, DIM, 1, 0.5, 1);
  fxPanel(PX + 236, 320, 'DELAY', 'dlyon', function (x2) {
    rotary('dlydiv', x2 + 60, cyA(18), 18, 'TIME', SALMON);
    knob('dlyfb', x2 + 160, cyA(20), 20, 'FEEDBACK', SALMON); knob('dlymix', x2 + 260, cyA(20), 20, 'MIX', SALMON);
    knob('dlytone', x2 + 60, cyB(SMALL), SMALL, 'TONE', SILVER);
    stsLedSwitch('sw:dlypp', x2 + 210 - 40, cyB(SMALL) - 8, 80, 'PING-PONG', vals.dlypp > 0.5, SILVER, 'dlypp');
  });
  fxPanel(PX + 562, 240, 'REVERB', 'revon', function (x3) {
    knob('revsize', x3 + 65, cyA(20), 20, 'SIZE', SALMON); knob('revmix', x3 + 175, cyA(20), 20, 'MIX', SALMON); knob('revdamp', x3 + 120, cyB(SMALL), SMALL, 'DAMP', SILVER);
  });
}

// ---- the display: the shown layer's filter (high-pass into the ladder), the output's scope, the eight voices ----
var FMIN = 20, FMAX = 20000, SX = 16, SY = 31, SW = 304, SH = 132, DISP = { px: 0, pw: 1 };
/** |H| in dB of the one-pole high-pass and of the ladder (24 dB from the fourth stage, 12 dB from the second) */
function ladderDb(f, fc, res, slope12) {
  var x = f / fc, k = 3.62 * res, ar = 1 - x * x, ai = 2 * x, br = ar * ar - ai * ai + k, bi = 2 * ar * ai;   // (1+jx)^2 = ar + j ai; (1+jx)^4 + k
  var num = (1 + 0.27 * k) * (1 + 0.27 * k) * (slope12 ? ar * ar + ai * ai : 1);
  return 10 * Math.log(num / (br * br + bi * bi)) / Math.LN10;
}
function hpDb(f, fh) { var x = f / fh; return 10 * Math.log((x * x) / (1 + x * x)) / Math.LN10; }
function screen() {
  var x = SX, y = SY, w = SW, h = SH, C = layCol();
  rr(x, y, w, h, 7); vgrad(y, y + h, [[0, [0.035, 0.04, 0.05], 1], [1, [0.02, 0.022, 0.028], 1]]); g.fill();
  var px = x + 8, pw = w - 16, py = y + 54, ph = h - 68;
  var fx = function (f) { return px + pw * Math.log(f / FMIN) / Math.log(FMAX / FMIN); };
  [100, 1000, 10000].forEach(function (f) { var gx = fx(f); g.new_path(); g.move_to(gx + 0.5, py); g.line_to(gx + 0.5, py + ph); rgba([1, 1, 1], 0.045); g.set_line_width(1); g.stroke(); text(f >= 1000 ? (f / 1000) + 'k' : '' + f, gx + 3, py + ph - 3, F_BOLD, 7.5, FAINT, 0.8, 0, 0.5); });
  if (scope.length && eng.active > 0) {
    var n = 256, peak = 0.02, i; for (i = 0; i < scope.length; i++) peak = Math.max(peak, Math.abs(scope[i]));
    var mid = py + ph * 0.55, amp = ph * 0.3;
    g.new_path(); for (i = 0; i < n; i++) { var sx = px + (pw * i) / (n - 1), sy = mid - (scope[i * 2] / peak) * amp; if (i) g.line_to(sx, sy); else g.move_to(sx, sy); }
    rgba(SILVER, 0.3); g.set_line_width(1.1); g.stroke();
  }
  var res = vals[LK('res')] / 100, s12 = vals[LK('slope')] > 0.5, hv = vals[LK('hpf')] / 100, fh = 8 + 2400 * hv * hv * hv, fl = Math.max(FMIN, Math.min(FMAX, dispFc));
  var y0 = py + ph * 0.42, floor = py + ph, yOf = function (db) { return Math.max(py, Math.min(floor, db > 0 ? y0 - (Math.min(db, 26) / 26) * (y0 - py) : y0 + (-db / 54) * (py + ph - y0))); };
  var pts = [];
  for (var k = 0; k <= 140; k++) { var f = FMIN * Math.pow(FMAX / FMIN, k / 140); pts.push([px + (pw * k) / 140, yOf(ladderDb(f, fl, res, s12) + hpDb(f, fh))]); }
  g.new_path(); g.move_to(pts[0][0], floor); pts.forEach(function (p) { g.line_to(p[0], p[1]); }); g.line_to(pts[pts.length - 1][0], floor); g.close_path(); vgrad(py, py + ph, [[0, C, 0.3], [0.6, C, 0.07], [1, C, 0]]); g.fill();
  g.new_path(); pts.forEach(function (p, i2) { if (i2) g.line_to(p[0], p[1]); else g.move_to(p[0], p[1]); }); glowStroke(mix(C, [1, 1, 1], 0.15), 0.95, 1.7);
  DISP.px = px; DISP.pw = pw;
  var fk = Math.max(FMIN, Math.min(FMAX, cutHz(vals[LK('cut')]))), hx = fx(fk), hy = Math.max(py + 6, Math.min(floor - 6, y0 - res * (y0 - py - 6) + 4)), hh = hover === 'flt' || (drag && drag.id === 'flt');
  R.push({ id: 'flt', kind: 'flt', x: hx - 11, y: hy - 11, w: 22, h: 22 });
  g.new_path(); g.arc(hx, hy, hh ? 9 : 7, 0, 2 * Math.PI); rgba(C, hh ? 0.28 : 0.16); g.fill();
  g.new_path(); g.arc(hx, hy, hh ? 4.6 : 3.8, 0, 2 * Math.PI); rgba(INK, 1); g.fill(); g.new_path(); g.arc(hx, hy, hh ? 4.6 : 3.8, 0, 2 * Math.PI); glowStroke(C, 0.9, 1.2);
  var lv = leadVoice();
  text(lv >= 0 ? noteName(eng.v[lv].pitch) : '—', x + 12, y + 46, F_LIGHT, 18, INK, lv >= 0 ? 0.95 : 0.35, 0, 0);
  text((vals.panel > 0.5 ? 'LOWER' : 'UPPER') + '  ·  ' + hz(dispFc), x + w - 12, y + 40, F_MED, 9, C, 1, 1, 0.3);
  text((s12 ? '12 dB' : '24 dB') + ' · RES ' + Math.round(res * 100) + '%', x + w - 12, y + 51, F_BOLD, 7.5, DIM, 1, 1, 1);
  presetBar(x, y - 2, w);
  for (var v = 0; v < 8; v++) { var e = eng.v[v], bx = x + 12 + v * 13; rr(bx, y + h - 11, 9, 3, 1.5); rgba([1, 1, 1], 0.06); g.fill(); if (e.env > 0.003) { rr(bx, y + h - 11, 9 * clamp01(e.env), 3, 1.5); rgba(Math.round(e.lay) ? PEACH : SALMON, 0.9); g.fill(); } }
  text(spec.kmode.e[Math.round(vals.kmode)].toUpperCase() + ' · ' + spec.assign.e[Math.round(vals.assign)].toUpperCase(), x + w - 12, y + h - 7, F_BOLD, 7.5, FAINT, 1, 1, 1);
  if (overlay.a > 0.01) {
    font(F_MED, 12); var tw = g.text_measure(overlay.text)[0]; font(F_BOLD, 7.5); var lw = g.text_measure(overlay.label)[0] + overlay.label.length * 1.2;
    var ow = Math.max(tw, lw) + 26, ox = x + (w - ow) / 2, oy = py + ph * 0.5 - 17;
    rr(ox, oy, ow, 34, 8); rgba([0.03, 0.035, 0.045], 0.88 * overlay.a); g.fill();
    text(overlay.label, x + w / 2, oy + 12, F_BOLD, 7.5, DIM, overlay.a, 0.5, 1.2); text(overlay.text, x + w / 2, oy + 27, F_MED, 12, C, overlay.a, 0.5, 0.2);
  }
  if (browse) browser(x, y, w, h);
  if (about) aboutPanel(x, y, w, h);
}
function aboutPanel(x, y, w, h) {
  R.push({ id: 'a:bg', kind: 'about', x: x, y: y, w: w, h: h });
  rr(x, y, w, h, 7); vgrad(y, y + h, [[0, [0.04, 0.045, 0.055], 1], [1, [0.025, 0.028, 0.034], 1]]); g.fill();
  text('EIGHT-VOICE POLY SYNTH · v' + VERSION, x + 14, y + 20, F_BOLD, 7.5, DIM, 1, 0, 0.8);
  [['LAYERS', 'UPPER and LOWER: two sounds, WHOLE / DUAL / SPLIT'], ['ASSIGN', 'SOLO · UNISON · POLY 1 (tails ring) · POLY 2 (tails cut)'], ['AGE', 'the eight voices drift apart, like an old instrument'],
    ['KNOBS', 'drag · Shift fine · double-click reset'], ['FILTER', 'drag the handle on the display']].forEach(function (l, i) {
    var ly = y + 40 + i * 14; text(l[0], x + 14, ly, F_BOLD, 7.5, SALMON, 0.9, 0, 0.6); text(fit(l[1], w - 90, F_MED, 7.5, 0), x + 76, ly, F_MED, 7.5, INK, 0.85, 0, 0); });
  text(fit('© 2026 STEREOTAPE SYNDICATE · STS LABS', w - 20, F_BOLD, 7.5, 0.3), x + w / 2, y + h - 8, F_BOLD, 7.5, FAINT, 1, 0.5, 0.3);
}
function section(x, w, name) { stsSection(x, w, name); }
function paint() {
  R = []; W = mgraphics.size[0]; H = mgraphics.size[1];
  vgrad(0, H, [[0, [0.08, 0.084, 0.098], 1], [1, [0.045, 0.046, 0.054], 1]]); g.rectangle(0, 0, W, H); g.fill();
  logo(16, 7, 'J8'); screen(); pageTabs(328, 30);
  if (page === 0) synthPage(); else if (page === 1) playPage(); else if (page === 2) fxPage();
  else { generatorBox(PX, 196); seqPanel(); patternBrowser(SQX + 6, 32, SQW - 12, 127); }
}

// ==== mouse =============================================================================================
function hit(x, y) { for (var i = R.length - 1; i >= 0; i--) { var r = R[i]; if (x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h) return r; } return null; }
function regions() { return R; }
function showOverlay(label, value) { overlay.label = label; overlay.text = value; overlay.a = 1; }
function fltText() { return hz(cutHz(vals[LK('cut')])) + ' · ' + Math.round(vals[LK('res')]) + '%'; }
function onclick(x, y, but, cmd, shiftKey) {
  var r = hit(x, y); drag = null;
  if (about && (!r || r.kind === 'about')) { about = false; dirty = true; return; }
  if (bankClick(r)) return;
  if (page === 3 && patternClick(r)) return;
  if (!r) return;
  if (r.kind === 'page') { page = r.n; dirty = true; return; }
  if (seqClick(r, x, y)) return;
  if (r.kind === 'page') page = r.n;
  else if (r.kind === 'layer') setVal('panel', r.n);
  else if (r.kind === 'flt') { drag = { id: 'flt', flt: true, x: x, y: y, c: vals[LK('cut')], e: vals[LK('res')] }; showOverlay('FILTER', fltText()); }
  else if (r.id === 'logo') about = !about;
  else if (r.kind === 'knob') { drag = { id: r.id, k: r.k, y: y, v: vals[r.k] }; showOverlay(spec[r.k].n.toUpperCase(), fmt(r.k, vals[r.k])); }
  else if (r.kind === 'step') { var n = spec[r.k].e.length, v0 = Math.round(vals[r.k]); drag = { id: r.id, k: r.k, y: y, n: n, v: v0, cur: v0, step: true, moved: false }; showOverlay(spec[r.k].n.toUpperCase(), spec[r.k].e[v0].toUpperCase()); }
  else if (r.kind === 'seg') setVal(r.k, Math.min(r.n - 1, Math.floor(((x - r.x) / r.w) * r.n)));
  else if (r.kind === 'toggle') setVal(r.extra, vals[r.extra] > 0.5 ? 0 : 1);
  dirty = true;
}
function ondrag(x, y, but, cmd, shiftKey) {
  if (!drag) return;
  if (!but) { if (drag.step && !drag.moved) { var nx = (drag.v + 1) % drag.n; setVal(drag.k, nx); showOverlay(spec[drag.k].n.toUpperCase(), spec[drag.k].e[nx].toUpperCase()); } drag = null; dirty = true; return; }
  if (seqDrag(x, y, shiftKey)) return;
  if (drag.flt) { setVal(LK('cut'), drag.c + ((x - drag.x) / DISP.pw) * 100 * (Math.log(FMAX / FMIN) / Math.LN2 / 10.3) / (shiftKey ? 6 : 1)); setVal(LK('res'), drag.e + (drag.y - y) * (shiftKey ? 0.1 : 0.6)); showOverlay('FILTER', fltText()); return; }
  if (drag.step) { var st = Math.round((drag.y - y) / 10); if (st) drag.moved = true; var nv = Math.max(0, Math.min(drag.n - 1, drag.v + st)); if (nv !== drag.cur) { drag.cur = nv; setVal(drag.k, nv); } showOverlay(spec[drag.k].n.toUpperCase(), spec[drag.k].e[nv].toUpperCase()); return; }
  var p = spec[drag.k], v = drag.v + ((drag.y - y) / (shiftKey ? 900 : 150)) * (p.max - p.min);
  setVal(drag.k, v); showOverlay(p.n.toUpperCase(), fmt(drag.k, Math.max(p.min, Math.min(p.max, v))));
}
function ondblclick(x, y) { var r = hit(x, y); if (r && r.kind === 'knob') { setVal(r.k, spec[r.k].init); showOverlay(spec[r.k].n.toUpperCase(), fmt(r.k, spec[r.k].init)); drag = null; } }
function onidle(x, y) { var r = hit(x, y), id = r ? r.id : null; if (id !== hover) { hover = id; dirty = true; setInfo(id); } }
function onidleout() { if (hover !== null) { hover = null; dirty = true; } }
function notifydeleted() { task.cancel(); listeners = []; }

//
// The plugins of the line have no sequencer (except STS-ACID, STS-909 and STS-808). Their face is built on the M4L
// device's v8ui code, which keeps its sequencer: the plugin build takes the device's sequencer files out and puts this one
// in their place. It answers the calls the rest of the device's code makes into them — nothing runs, nothing is drawn,
// and every key plays the sound.
var M = typeof M !== 'undefined' && M ? M : Q;   // the family's name for the engine's layout (the device's sequencer file set it)
// SQX / SQW / PX: the sequencer's place on the device's panel (0: nowhere); the SQ80's SQW is its wave ROM, set before: kept
var held = [], seqCur = -1, seqFlash = [], SQX = 0, SQW = typeof SQW !== 'undefined' ? SQW : 0, PX = 0, page = typeof page === 'number' ? page : 0;
function seqMidi() { return false; }      // the keys always play the sound
function seqParam() { }
function seqVoices() { }
function writePattern() { }
function writeArp() { }
function attachSteps() { }
function readSeq() { }
function seqTick() { return false; }      // nothing of the sequencer moves
function seqInfo() { return null; }
function seqClick() { return false; }
function seqDrag() { return false; }
function patternClick() { return false; }
function pageTabs() { }
function generatorBox() { }
function seqPanel() { }
function seqPage() { }
function patternBrowser() { }
function loadSavedPhrase() { }


//
// Presets and banks of the STS family's instruments (STS-MINI, STS-SQ80): the factory banks (built in), User (saved
// by itself next to the device as a .json file) and any bank loaded from a file. A preset is a sound only: the
// sequencer, its pattern and the arpeggiator are never touched. The preset bar sits on top of the display; its name
// opens the browser over it. Concatenated after the device's face. Injected by the build: PRODUCT (the device's
// name: files and messages), ON_ACCENT (text on the accent colour), FACTORY, SOUND_KEYS.

// a factory preset may hold only what differs from Init (the first preset): cleanPreset fills in the rest
var banks = FACTORY.map(function (b) { return { name: b.name, presets: b.presets.map(cleanPreset), factory: true }; });
var userBank = { name: 'User', presets: [], user: true }; banks.push(userBank);
var userLoaded = false, imports = [], curBank = 0, curPreset = 0, presetName = 'Init', snapshot = '', browse = null;
function capture(name) {
  var snd = {}; SOUND_KEYS.forEach(function (k) { snd[k] = Math.round(vals[k] * 100) / 100; });
  var o = { n: name, s: snd };
  if (typeof presetExtra === 'function') { var x = presetExtra(); if (x !== undefined && x !== null) o.x = x; }   // what a device keeps beside the knobs (STS-W8: its USER table)
  return o;
}
function stateKey() { var c = capture(''); return SOUND_KEYS.map(function (k) { return Math.round(c.s[k] * 10); }).join(','); }
function applyPreset(b, i) {
  var pr = banks[b].presets[i]; if (!pr) return;
  if (typeof applyPresetExtra === 'function') applyPresetExtra(pr.x);
  SOUND_KEYS.forEach(function (k) { if (pr.s[k] !== undefined) setVal(k, pr.s[k]); });
  curBank = b; curPreset = i; presetName = pr.n; snapshot = stateKey(); dirty = true;
}
function stepPreset(d) {
  var b = curBank, i = curPreset + d;
  while (i < 0 || i >= banks[b].presets.length) {   // walk on into the neighbouring banks
    if (i < 0) { b = (b - 1 + banks.length) % banks.length; i = banks[b].presets.length - 1; }
    else { b = (b + 1) % banks.length; i = 0; }
    if (banks[b].presets.length) break;
  }
  if (banks[b].presets.length) applyPreset(b, Math.max(0, Math.min(banks[b].presets.length - 1, i)));
}
function say(t) { showOverlay('PRESETS', t); }
// files: Max dictionaries read and write JSON
function readJson(path) { var d = new Dict(); d.import_json(path); return JSON.parse(d.stringify()); }
function writeJson(path, o) { var d = new Dict(); d.parse(JSON.stringify(o)); d.export_json(path); }
function bankDir() { var f = PATCHER && PATCHER.filepath ? '' + PATCHER.filepath : ''; var k = Math.max(f.lastIndexOf('/'), f.lastIndexOf('\\')); return k > 0 ? f.slice(0, k + 1) : ''; }
function userPath() { var d = bankDir(); return d ? d + PRODUCT + ' User Bank.json' : ''; }
var BANK_FORMAT = PRODUCT.toLowerCase() + '-bank';   // sts-mini-bank, sts-sq80-bank
function validBank(o) { return o && o.presets && o.presets.length !== undefined; }
function cleanPreset(p) {
  var init = FACTORY[0].presets[0].s, snd = {}; SOUND_KEYS.forEach(function (k) { snd[k] = p.s && p.s[k] !== undefined && isFinite(+p.s[k]) ? +p.s[k] : init[k]; });
  var o = { n: '' + (p.n || 'Preset'), s: snd }; if (typeof p.x === 'string') o.x = p.x; if (typeof p.c === 'string' && p.c.length < 24) o.c = p.c;
  return o;
}
function loadUserBank() {
  var path = userPath(); if (!path) return;
  try { var f = new File(path, 'read'); var exists = f.isopen; f.close(); if (!exists) return; } catch (e) { }   // nothing saved yet: no 'file not found' in the Max console
  try { var o = readJson(path); if (validBank(o)) { userBank.presets = o.presets.map(cleanPreset); (o.imports || []).forEach(function (q) { importBank(q, true); }); } } catch (e) { }
}
function saveUserBank() {
  var path = userPath(); if (!path) { say('no folder for the User bank — EXPORT it'); return false; }
  try { writeJson(path, { format: BANK_FORMAT, version: 1, name: 'User', presets: userBank.presets, imports: imports }); return true; } catch (e) { say('could not write the User bank'); return false; }
}
function importBank(path, quiet) {
  try {
    var o = readJson(path); if (!validBank(o) || !o.presets.length) { if (!quiet) say('not a ' + PRODUCT + ' bank'); return; }
    var name = '' + (o.name || path.replace(/^.*[\/\\]/, '').replace(/\.json$/i, ''));
    var b = { name: name, presets: o.presets.map(cleanPreset), path: path }, at = -1;
    banks.forEach(function (x, i) { if (x.path === path) at = i; });
    if (at >= 0) banks[at] = b; else banks.push(b);
    if (imports.indexOf(path) < 0) { imports.push(path); if (!quiet) saveUserBank(); }
    if (!quiet) { say('loaded ' + name); if (browse) browse.bank = at >= 0 ? at : banks.length - 1; }
  } catch (e) { if (!quiet) say('could not read that file'); }
}
// the dialogs' answers (from the patch)
function savename() {
  // [dialog] answers "symbol <text>": the word symbol is Max's type tag, not part of the name
  var parts = Array.prototype.slice.call(arguments); if (parts.length && ('' + parts[0]) === 'symbol') parts.shift();
  var name = parts.join(' ').replace(/^\s+|\s+$/g, ''); if (!name) return;
  if (typeof namingPattern !== 'undefined' && namingPattern) { namingPattern = false; savePatternNamed(name); return; }
  var pr = capture(name), at = -1; userBank.presets.forEach(function (p, i) { if (p.n === name) at = i; });
  if (at >= 0) userBank.presets[at] = pr; else { userBank.presets.push(pr); at = userBank.presets.length - 1; }
  var ub = banks.indexOf(userBank); curBank = ub; curPreset = at; presetName = name; snapshot = stateKey();
  if (saveUserBank()) say('saved to User: ' + name);
  if (browse) browse.bank = ub; dirty = true;
}
function loadbank(path) { importBank('' + path, false); dirty = true; }
function exportbank(path) {
  path = '' + path; if (!/\.json$/i.test(path)) path += '.json';
  var b = banks[browse ? browse.bank : curBank];
  try { writeJson(path, { format: BANK_FORMAT, version: 1, name: b.name, presets: b.presets }); say('exported ' + b.name); } catch (e) { say('could not write that file'); }
}
function deletePreset() {
  if (banks[curBank] !== userBank || !userBank.presets[curPreset]) { say('only User presets can be deleted'); return; }
  var n = userBank.presets[curPreset].n; userBank.presets.splice(curPreset, 1); curPreset = Math.max(0, curPreset - 1);
  if (saveUserBank()) say('deleted ' + n);
}
/** after the parameters are attached: the User bank, and whether the set holds Init or its own sound */
function startPresets() {
  if (!userLoaded) { userLoaded = true; loadUserBank(); if (typeof loadUserPatterns === 'function') loadUserPatterns(); }
  snapshot = stateKey(); var init = FACTORY[0].presets[0], same = SOUND_KEYS.every(function (k) { return Math.abs(vals[k] - init.s[k]) < 0.05; });
  presetName = same ? 'Init' : 'Live Set'; if (!same) snapshot = '';
}

// ==== drawing: the bar on the display, the browser over it ======================================================
function presetBar(x, y, w) {
  var by = y + 8, bh = 17, bk = banks[curBank], mod = snapshot && stateKey() !== snapshot, hb = hover === 'p:bank', hn = hover === 'p:name';
  R.push({ id: 'p:bank', kind: 'button', x: x + 8, y: by, w: 56, h: bh }, { id: 'p:prev', kind: 'button', x: x + 66, y: by, w: 16, h: bh },
    { id: 'p:name', kind: 'button', x: x + 82, y: by, w: w - 128, h: bh }, { id: 'p:next', kind: 'button', x: x + w - 46, y: by, w: 16, h: bh }, { id: 'p:save', kind: 'button', x: x + w - 28, y: by, w: 20, h: bh });
  rr(x + 8, by, w - 16, bh, 5); rgba([1, 1, 1], 0.04); g.fill();
  rr(x + 9, by + 1, 54, bh - 2, 4); rgba(browse ? ACCENT : [1, 1, 1], browse ? 0.92 : hb ? 0.12 : 0.07); g.fill();
  text(fit(bk.name.toUpperCase(), 48, F_BOLD, 7.5, 0.6), x + 36, by + 11.5, F_BOLD, 7.5, browse ? ON_ACCENT : DIM, 1, 0.5, 0.6);
  chevron(x + 74, by + 8.5, -1, hover === 'p:prev'); chevron(x + w - 38, by + 8.5, 1, hover === 'p:next');
  text(fit(presetName + (mod ? ' *' : ''), w - 136, F_MED, 9.5, 0), x + 82 + (w - 128) / 2, by + 12, F_MED, 9.5, hn ? ACCENT : INK, 1, 0.5, 0);
  var sx = x + w - 18, sy = by + 8.5, hs = hover === 'p:save'; rgba(hs ? ACCENT : DIM, 1); g.set_line_width(1.2);   // save: a disk
  rr(sx - 4.5, sy - 4.5, 9, 9, 1.5); g.stroke(); g.new_path(); g.rectangle(sx - 2.5, sy - 4.5, 5, 3); g.fill(); g.new_path(); g.rectangle(sx - 2.5, sy + 1, 5, 2.5); g.fill();
}
var PER_PAGE = 10;   // five rows: the page arrows sit under them
function browser(x, y, w, h) {
  var b = banks[browse.bank], ty = y + 30;
  rr(x + 1, y + 28, w - 2, h - 29, 6); rgba([0.025, 0.028, 0.032], 1); g.fill();
  // bank tabs, three at a time
  var first = Math.max(0, Math.min(browse.bank - 1, banks.length - 3));
  R.push({ id: 'br:tabprev', kind: 'button', x: x + 4, y: ty, w: 16, h: 16 }, { id: 'br:tabnext', kind: 'button', x: x + w - 20, y: ty, w: 16, h: 16 });
  if (banks.length > 3) { chevron(x + 12, ty + 8, -1, hover === 'br:tabprev'); chevron(x + w - 12, ty + 8, 1, hover === 'br:tabnext'); }
  for (var t = 0; t < Math.min(3, banks.length); t++) {
    var bi = first + t, tw = (w - 44) / 3, tx = x + 22 + t * tw, sel = bi === browse.bank, id = 'br:tab:' + bi, hot = hover === id;
    R.push({ id: id, kind: 'btab', bank: bi, x: tx, y: ty, w: tw - 3, h: 16 });
    rr(tx, ty, tw - 3, 16, 8); rgba(sel ? ACCENT : [1, 1, 1], sel ? 0.92 : hot ? 0.12 : 0.06); g.fill();
    text(fit(banks[bi].name.toUpperCase(), tw - 10, F_BOLD, 7.5, 0.5), tx + (tw - 3) / 2, ty + 11, F_BOLD, 7.5, sel ? ON_ACCENT : DIM, 1, 0.5, 0.5);
  }
  // the presets, two columns
  var pages = Math.max(1, Math.ceil(b.presets.length / PER_PAGE)); browse.page = Math.min(browse.page, pages - 1);
  var ly = ty + 21;
  if (!b.presets.length) text(b.user ? 'Save a sound with the disk' : 'Empty bank', x + w / 2, ly + 42, F_MED, 9, FAINT, 1, 0.5, 0);
  var onPage = Math.min(PER_PAGE, b.presets.length - browse.page * PER_PAGE), rows = Math.max(1, Math.ceil(onPage / 2));
  for (var k = 0; k < PER_PAGE; k++) {
    var pi = browse.page * PER_PAGE + k, pr = b.presets[pi]; if (!pr) break;
    var col = Math.floor(k / rows), row = k % rows, ix = x + 6 + col * ((w - 12) / 2), iy = ly + row * 13.5, iw = (w - 12) / 2 - 3;
    var cur0 = browse.bank === curBank && pi === curPreset, idp = 'br:p:' + pi, hp = hover === idp;
    R.push({ id: idp, kind: 'preset', bank: browse.bank, i: pi, x: ix, y: iy, w: iw, h: 13 });
    if (cur0 || hp) { rr(ix, iy, iw, 13, 4); rgba(cur0 ? ACCENT : [1, 1, 1], cur0 ? 0.18 : 0.07); g.fill(); }
    text(fit(pr.n, iw - 16, F_MED, 8.5, 0), ix + 6, iy + 9.5, F_MED, 8.5, cur0 ? ACCENT : INK, cur0 ? 1 : 0.88, 0, 0);
  }
  if (pages > 1) {
    var gy0 = y + h - 40;
    R.push({ id: 'br:pgprev', kind: 'button', x: x + w - 66, y: gy0, w: 16, h: 14 }, { id: 'br:pgnext', kind: 'button', x: x + w - 38, y: gy0, w: 16, h: 14 });
    chevron(x + w - 58, gy0 + 7, -1, hover === 'br:pgprev'); chevron(x + w - 30, gy0 + 7, 1, hover === 'br:pgnext');
    text((browse.page + 1) + '/' + pages, x + w - 44, gy0 + 10, F_BOLD, 7.5, DIM, 1, 0.5, 0);
  }
  // actions
  var fy = y + h - 21, ax = x + 6;
  [['br:load', 'LOAD', 40], ['br:export', 'EXPORT', 50], ['br:del', 'DELETE', 48, false, CORAL]].forEach(function (a) {
    if (a[0] === 'br:del' && !b.user) return;
    pill(a[0], ax, fy, a[2], 15, a[1], !!a[3], a[4] || ACCENT, 'button', null, 7); ax += a[2] + 3;
  });
  iconButton('br:close', x + w - 22, fy, 16, 15, function (cx, cy) { g.new_path(); g.move_to(cx - 3, cy - 3); g.line_to(cx + 3, cy + 3); g.move_to(cx + 3, cy - 3); g.line_to(cx - 3, cy + 3); g.stroke(); });
}

// ==== clicks ======================================================================================================
/** a click while the browser is open, or on the bar; true when handled */
function bankClick(r) {
  if (browse && (!r || (r.id.indexOf('br:') !== 0 && r.id.indexOf('p:') !== 0))) { browse = null; dirty = true; return true; }   // a click outside closes it
  if (!r) return false;
  if (r.kind === 'preset') applyPreset(r.bank, r.i);
  else if (r.kind === 'btab') { browse.bank = r.bank; browse.page = 0; }
  else if (r.id === 'br:tabprev') { browse.bank = (browse.bank - 1 + banks.length) % banks.length; browse.page = 0; }
  else if (r.id === 'br:tabnext') { browse.bank = (browse.bank + 1) % banks.length; browse.page = 0; }
  else if (r.id === 'br:pgprev') browse.page = Math.max(0, browse.page - 1);
  else if (r.id === 'br:pgnext') browse.page++;
  else if (r.id === 'br:load') outlet(1, 'open');
  else if (r.id === 'br:export') outlet(1, 'export');
  else if (r.id === 'br:del') deletePreset();
  else if (r.id === 'br:close') browse = null;
  else if (r.id === 'p:bank' || r.id === 'p:name') { browse = browse ? null : { bank: curBank, page: Math.floor(curPreset / PER_PAGE) }; about = false; }
  else if (r.id === 'p:prev') stepPreset(-1);
  else if (r.id === 'p:next') stepPreset(1);
  else if (r.id === 'p:save') { if (typeof namingPattern !== 'undefined') namingPattern = false; outlet(1, 'name'); }
  else return false;
  dirty = true; return true;
}
/** for the tests: what the bar shows */
function presetState() { return { name: presetName, modified: !!(snapshot && stateKey() !== snapshot), bank: banks[curBank].name, preset: curPreset, browsing: !!browse }; }
var BANK_INFO = ['Presets', '‹ › step through the presets; the name opens the browser (banks, LOAD, EXPORT); the disk saves the sound to the User bank. * = changed since loaded. Presets are sounds only: the sequencer is left alone (save patterns with the disk in the SEQ header).'];
