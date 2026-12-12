// Frequency Oasis — reverb engine.
// Real convolution with generated impulse responses, click-free parameter changes
// (A/B convolver crossfade), true RT60 decay, a limiter, and tails that ring out on stop.

export const TYPES = {
  ambience:  { n: "Ambience",  d: 0.4, er: 10, span: 0.03, fade: 0.002, modes: 0, note: "0.2–0.5 s · distance without tail" },
  room:      { n: "Room",      d: 0.9, er: 8,  span: 0.05, fade: 0.008, modes: 0, note: "0.3–1.2 s · believable small space" },
  chamber:   { n: "Chamber",   d: 1.8, er: 12, span: 0.07, fade: 0.015, modes: 0, note: "1–2.5 s · bright character room" },
  plate:     { n: "Plate",     d: 2.2, er: 0,  span: 0.01, fade: 0.001, modes: 9, note: "1.5–3.5 s · vocal sheen, no room" },
  hall:      { n: "Hall",      d: 3.2, er: 16, span: 0.09, fade: 0.03,  modes: 0, note: "2–4.5 s · smooth long bloom" },
  cathedral: { n: "Cathedral", d: 5.5, er: 18, span: 0.12, fade: 0.05,  modes: 0, note: "4–8 s · extreme wash" },
  spring:    { n: "Spring",    d: 1.6, er: 0,  span: 0.01, fade: 0.001, modes: 5, chirp: 1, note: "Metallic splash · guitar character" },
};

const rnd = () => Math.random() * 2 - 1;
const TAU = Math.PI * 2;

// Impulse response: early reflections + exponential noise tail whose highs die faster (damping).
export function makeIR(ctx, type, decay, damp) {
  const sr = ctx.sampleRate, P = TYPES[type];
  const len = Math.ceil(sr * Math.min(8, decay * 1.1 + 0.15));
  const ir = ctx.createBuffer(2, len, sr);
  for (let ch = 0; ch < 2; ch++) {
    const d = ir.getChannelData(ch);
    for (let i = 0; i < P.er; i++) {
      const pos = Math.floor((0.003 + Math.random() * P.span) * sr);
      d[pos] += rnd() * 0.7 * (1 - pos / (P.span * sr + 1) * 0.6);
    }
    const modes = Array.from({ length: P.modes }, () => ({ w: TAU * (200 + Math.random() * 3000), p: Math.random() * TAU, a: 0.04 + Math.random() * 0.08 }));
    let l1 = 0, l2 = 0;
    for (let i = 0; i < len; i++) {
      const t = i / sr;
      const env = Math.exp((-6.908 * t) / decay) * Math.min(1, t / (P.fade + 0.004)); // -60 dB at `decay`
      let v = rnd() * env;
      for (const m of modes) v += Math.sin(m.w * t + m.p) * m.a * env;
      if (P.chirp) v += Math.sin(TAU * (80 + t * 60) * t) * 0.1 * Math.exp(-t * 5);
      const a = Math.max(0.04, 1 - damp * 0.96 * (0.2 + 0.8 * Math.min(1, t / (decay * 0.7)))); // darker as it decays
      l1 += a * (v - l1); l2 += a * (l1 - l2);
      d[i] += l2;
    }
  }
  return ir;
}

// 112 BPM, 16th-note grid. Sparse arrays: holes are rests. Values are semitones above A3.
const MEL = [12, , , 9, , , 7, , 4, , , 7, , 9, , , 12, , , 16, , , 14, , 12, , 9, , 7, , , , ];

export class Reverb {
  constructor() {
    this.s = { type: "plate", decay: 2.2, pre: 25, wet: 26, damp: 0.45, hpf: 180, src: "melody", duck: false, bypass: false };
    this.playing = false; this.hits = []; this.freq = new Uint8Array(512);
  }

  init() {
    if (this.ctx) return this.ctx;
    const c = (this.ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: "interactive" }));
    const out = (this.out = c.createGain()); out.gain.value = 0.9;
    const lim = c.createDynamicsCompressor();
    Object.entries({ threshold: -8, knee: 10, ratio: 8, attack: 0.003, release: 0.2 }).forEach(([k, v]) => (lim[k].value = v));
    const an = (this.an = c.createAnalyser()); an.fftSize = 1024; an.smoothingTimeConstant = 0.78;
    out.connect(lim); lim.connect(an); an.connect(c.destination);

    this.bus = c.createGain(); this.bus.connect(out);                 // dry path
    this.pre = c.createDelay(0.5); this.send = c.createGain();       // wet path: bus → pre-delay → send → convolvers
    this.bus.connect(this.pre); this.pre.connect(this.send);
    this.hp = c.createBiquadFilter(); this.hp.type = "highpass";
    this.lp = c.createBiquadFilter(); this.lp.type = "lowpass";
    this.duck = c.createGain();
    this.slots = [0, 1].map(() => {
      const conv = c.createConvolver(), g = c.createGain(); g.gain.value = 0;
      this.send.connect(conv); conv.connect(g); g.connect(this.hp); return { conv, g };
    });
    this.hp.connect(this.lp); this.lp.connect(this.duck); this.duck.connect(out);
    this.cur = -1;

    this.nz = c.createBuffer(1, c.sampleRate, c.sampleRate);
    const nd = this.nz.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = rnd();
    this._apply(["pre", "wet", "hpf", "damp", "type"], true);
    return c;
  }

  set(p) {
    Object.assign(this.s, p);
    if (this.ctx) this._apply(Object.keys(p));
  }

  _apply(ks, now = false) {
    const s = this.s, c = this.ctx, t = c.currentTime, has = (k) => ks.includes(k);
    if (has("pre")) this.pre.delayTime.setTargetAtTime(s.pre / 1000, t, 0.02);
    if (has("wet") || has("bypass")) this.send.gain.setTargetAtTime(s.bypass ? 0 : (s.wet / 100) * 2.4, t, 0.03);
    if (has("hpf")) this.hp.frequency.setTargetAtTime(s.hpf, t, 0.03);
    if (has("damp")) this.lp.frequency.setTargetAtTime(2500 + (1 - s.damp) * 13500, t, 0.05);
    if (has("duck") && !s.duck) this.duck.gain.setTargetAtTime(1, t, 0.05);
    if (has("type") || has("decay") || has("damp")) {
      clearTimeout(this._rt);
      if (now) this._rebuild(); else this._rt = setTimeout(() => this._rebuild(), 120);
    }
  }

  // Build the new IR on the idle convolver, then crossfade — no clicks while dragging sliders.
  _rebuild() {
    const c = this.ctx, t = c.currentTime, n = this.cur < 0 ? 0 : 1 - this.cur;
    this.slots[n].conv.buffer = makeIR(c, this.s.type, this.s.decay, this.s.damp);
    const up = this.slots[n].g.gain; up.cancelScheduledValues(t); up.setTargetAtTime(1, t, 0.05);
    if (this.cur >= 0) { const dn = this.slots[this.cur].g.gain; dn.cancelScheduledValues(t); dn.setTargetAtTime(0, t, 0.05); }
    this.cur = n;
  }

  // ---- voices (all go through `bus`, so the reverb treats them identically) ----
  _env(g, t, a, d, pk) { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(pk, t + a); g.gain.exponentialRampToValueAtTime(0.0008, t + a + d); }
  _tone(type, f, t, a, d, v, f2) {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d * 0.4);
    this._env(g, t, a, d, v); o.connect(g); g.connect(this.bus); o.start(t); o.stop(t + a + d + 0.05);
  }
  _noise(t, d, f, type, v) {
    const c = this.ctx, s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.nz; fl.type = type; fl.frequency.value = f; fl.Q.value = 0.8;
    this._env(g, t, 0.002, d, v); s.connect(fl); fl.connect(g); g.connect(this.bus); s.start(t, Math.random() * 0.5, d + 0.05);
  }
  _hit(k, t, v) {
    this.hits.push({ t, v, k }); if (this.hits.length > 80) this.hits.shift();
    if (this.s.duck && k !== "hat" && k !== "pad") { // duck the wet return so the tail blooms in the gaps
      const g = this.duck.gain; g.cancelScheduledValues(t); g.setTargetAtTime(0.16, t, 0.006); g.setTargetAtTime(1, t + 0.05, 0.14);
    }
  }
  pluck(f, t, v) { this._tone("triangle", f, t, 0.008, 0.9, v); this._tone("sine", f * 2, t, 0.004, 0.5, v * 0.3); }

  _step(n, t) {
    const b = n % 16, src = this.s.src;
    if (src === "melody") {
      const m = MEL[n % 32];
      if (m != null) { this.pluck(220 * 2 ** (m / 12), t, 0.42); this._hit("pluck", t, 0.6); }
      if (b === 0) this.pluck(110, t, 0.3);
    } else if (src === "drums") {
      if (b % 4 === 0) { this._tone("sine", 150, t, 0.002, 0.3, 0.9, 45); this._hit("kick", t, 0.9); }
      if (b === 4 || b === 12) { this._noise(t, 0.2, 1800, "bandpass", 0.55); this._tone("triangle", 190, t, 0.002, 0.12, 0.3); this._hit("snare", t, 0.8); }
      if (b % 2 === 1) { this._noise(t, 0.05, 7000, "highpass", 0.15); this._hit("hat", t, 0.25); }
    } else if (n % 32 === 0) {
      [220, 277.18, 329.63, 440].forEach((f) => this._tone("triangle", f, t, 0.6, 3.2, 0.1));
      this._hit("pad", t, 0.7);
    }
  }

  start() {
    this.init(); this.ctx.resume();
    if (this.timer) return;
    this.n = 0; this.next = this.ctx.currentTime + 0.08; this.playing = true;
    const tick = () => { while (this.next < this.ctx.currentTime + 0.2) { this._step(this.n++, this.next); this.next += 60 / 112 / 4; } };
    tick(); this.timer = setInterval(tick, 40);
  }
  stop() { clearInterval(this.timer); this.timer = 0; this.playing = false; } // scheduled notes + tail ring out naturally

  ping() { // one tap = one hit, for hearing the tail on its own
    this.init(); this.ctx.resume();
    const t = this.ctx.currentTime + 0.01;
    if (this.s.src === "drums") { this._noise(t, 0.2, 1800, "bandpass", 0.7); this._hit("snare", t, 0.9); }
    else { this.pluck(523.25, t, 0.6); this._hit("pluck", t, 0.9); }
  }

  // Smoothed band energy 0..1 for the visuals.
  analyse(m) {
    if (!this.an) { m.lo *= 0.9; m.mid *= 0.9; m.hi *= 0.9; return; }
    const f = this.freq; this.an.getByteFrequencyData(f);
    const avg = (a, b) => { let s = 0; for (let i = a; i < b; i++) s += f[i]; return s / ((b - a) * 255); };
    m.lo += (avg(1, 6) - m.lo) * 0.4; m.mid += (avg(7, 40) - m.mid) * 0.4; m.hi += (avg(41, 200) - m.hi) * 0.4;
  }
}
