// Frequency Oasis — visuals. One rAF loop drives:
//  1) a living aurora background (reacts to the audio),
//  2) the Playground "scope": every hit flashes dry, then — after the pre-delay — launches a
//     reverb ring whose lifetime is the decay time, whose colour is the damping, and whose
//     echoes are the early reflections. Tap the scope to fire a hit.

import { TYPES } from "./audio.js";

export const meter = { lo: 0, mid: 0, hi: 0 };
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

export function startViz(bgc, rev) {
  const bx = bgc.getContext("2d");
  let W, H, sc = null;
  const blobs = [165, 190, 150, 205, 135].map((h) => ({ h, r: 0.4 + Math.random() * 0.3, sp: 0.03 + Math.random() * 0.04, ph: Math.random() * 6.3 }));
  const dust = Array.from({ length: 46 }, () => ({ x: Math.random(), y: Math.random(), z: 0.3 + Math.random() * 0.7 }));
  const size = () => { W = bgc.width = Math.ceil(innerWidth / 2); H = bgc.height = Math.ceil(innerHeight / 2); };
  size(); addEventListener("resize", size);

  function bg(t) {
    bx.globalCompositeOperation = "source-over"; bx.fillStyle = "#04100e"; bx.fillRect(0, 0, W, H);
    bx.globalCompositeOperation = "lighter";
    for (const b of blobs) {
      const x = (0.5 + Math.sin(t * b.sp + b.ph) * 0.45) * W, y = (0.5 + Math.cos(t * b.sp * 0.8 + b.ph * 1.7) * 0.45) * H;
      const r = b.r * Math.max(W, H) * (1 + meter.lo * 0.5), g = bx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `hsla(${b.h + meter.hi * 40},85%,52%,${0.08 + meter.lo * 0.12 + meter.mid * 0.05})`);
      g.addColorStop(1, "hsla(180,80%,40%,0)");
      bx.fillStyle = g; bx.fillRect(0, 0, W, H);
    }
    for (const d of dust) {
      d.y -= 0.0003 * d.z * (1 + meter.mid * 8); if (d.y < 0) d.y = 1;
      bx.fillStyle = `hsla(165,90%,80%,${0.15 + d.z * 0.35 + meter.hi * 0.4})`;
      bx.fillRect(d.x * W + Math.sin(t + d.z * 9) * 6, d.y * H, d.z * 2.2, d.z * 2.2);
    }
  }

  function scope(cv) {
    const c = cv.getContext("2d"), rings = [], parts = [], pend = [];
    let w = 0, h = 0, dpr = 1, pulse = 0, org = null, lastIdle = -9, lastT = 0;
    const fit = () => { dpr = Math.min(devicePixelRatio || 1, 2); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * dpr; cv.height = h * dpr; c.fillStyle = "#030e0c"; c.fillRect(0, 0, cv.width, cv.height); };
    fit(); const ro = new ResizeObserver(fit); ro.observe(cv);
    cv.onpointerdown = (e) => { const r = cv.getBoundingClientRect(); org = { x: e.clientX - r.left, y: e.clientY - r.top }; rev.ping(); navigator.vibrate?.(8); };

    return {
      stop() { ro.disconnect(); cv.onpointerdown = null; },
      draw(t) {
        const s = rev.s, now = rev.ctx ? rev.ctx.currentTime : t, dt = Math.min(0.05, t - lastT || 0.016); lastT = t;
        const cx = w / 2, cy = h / 2, R = Math.min(w, h) / 2, T = TYPES[s.type], hue = 190 - s.damp * 60;
        c.setTransform(dpr, 0, 0, dpr, 0, 0);
        c.globalCompositeOperation = "source-over"; c.fillStyle = "rgba(3,14,12,.2)"; c.fillRect(0, 0, w, h);
        c.globalCompositeOperation = "lighter";

        while (rev.hits.length && rev.hits[0].t <= now) { // dry hit now, wet ring after the pre-delay
          const k = rev.hits.shift(); pulse = Math.max(pulse, k.v);
          if (k.k !== "hat") pend.push({ at: k.t + s.pre / 1000, v: k.v, x: org?.x ?? cx, y: org?.y ?? cy }); org = null;
        }
        if (!rev.playing && t - lastIdle > 2.8) { lastIdle = t; pend.push({ at: -1, v: 0.5, x: cx, y: cy }); } // alive when idle
        for (let i = pend.length; i--; ) {
          const p = pend[i]; if (p.at > now) continue; pend.splice(i, 1);
          rings.push({ b: now, life: Math.max(0.7, s.decay * 1.05), x: p.x, y: p.y, v: p.v, a: 0.35 + (s.wet / 100) * 1.1 });
          for (let n = 0; n < 9 && parts.length < 240; n++) { const an = Math.random() * 6.283, sp = R * (0.15 + Math.random() * 0.5); parts.push({ x: p.x, y: p.y, vx: Math.cos(an) * sp, vy: Math.sin(an) * sp, b: now, life: Math.min(4, 0.6 + s.decay * 0.7) }); }
        }

        // reverb rings: radius grows over the decay, alpha falls exponentially (-60 dB at the end)
        const echoes = Math.min(4, Math.ceil(T.er / 5));
        for (let i = rings.length; i--; ) {
          const r = rings[i], age = now - r.b; if (age > r.life || age < 0) { if (age > r.life) rings.splice(i, 1); continue; }
          const k = age / r.life, maxR = R * (0.45 + Math.min(s.decay / 6, 1) * 0.55), rad = maxR * (1 - (1 - k) ** 2.2), al = r.a * Math.exp(-5 * k);
          c.lineWidth = 6 + (1 - k) * 14 * r.v; c.strokeStyle = `hsla(${hue + k * 40},90%,55%,${al * 0.25})`; c.beginPath(); c.arc(r.x, r.y, rad, 0, 6.283); c.stroke();
          c.lineWidth = 1 + (1 - k) * 4 * r.v; c.strokeStyle = `hsla(${hue + k * 40},95%,72%,${al})`; c.beginPath(); c.arc(r.x, r.y, rad, 0, 6.283); c.stroke();
          for (let e = 1; e <= echoes; e++) { c.lineWidth = 1; c.strokeStyle = `hsla(${hue + 30},90%,75%,${al * 0.4})`; c.beginPath(); c.arc(r.x, r.y, rad * (1 - e * 0.13), 0, 6.283); c.stroke(); }
        }

        // spectrum ring (mirrored)
        const f = rev.freq, N = 72;
        for (let i = 0; i < N; i++) {
          const j = i < N / 2 ? i : N - 1 - i, v = rev.an ? f[Math.floor((j / (N / 2)) ** 1.6 * 180) + 1] / 255 : 0.04 + 0.03 * Math.sin(t * 2 + j);
          const a = (i / N) * 6.283 - 1.5708, r0 = R * 0.3, r1 = r0 + v * R * 0.4;
          c.lineWidth = 2.5; c.lineCap = "round"; c.strokeStyle = `hsla(${hue + j * 3.5},95%,${55 + v * 25}%,${0.35 + v * 0.65})`;
          c.beginPath(); c.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); c.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); c.stroke();
        }

        // particles shed by each hit; they live as long as the tail
        for (let i = parts.length; i--; ) {
          const p = parts[i], age = now - p.b; if (age > p.life || age < 0) { if (age > p.life) parts.splice(i, 1); continue; }
          p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 0.985; p.vy *= 0.985;
          c.fillStyle = `hsla(${hue + 20},95%,75%,${(1 - age / p.life) ** 2})`; c.fillRect(p.x - 1.5, p.y - 1.5, 3, 3);
        }

        pulse *= 0.9; const o = R * (0.1 + meter.lo * 0.12 + pulse * 0.1), g = c.createRadialGradient(cx, cy, 0, cx, cy, o * 2.4);
        g.addColorStop(0, `hsla(${hue},100%,92%,${0.55 + pulse * 0.4})`); g.addColorStop(0.4, `hsla(${hue},95%,60%,.35)`); g.addColorStop(1, "hsla(180,90%,50%,0)");
        c.fillStyle = g; c.beginPath(); c.arc(cx, cy, o * 2.4, 0, 6.283); c.fill();
      },
    };
  }

  (function frame(ts) {
    requestAnimationFrame(frame);
    if (document.hidden) return;
    rev.analyse(meter); bg(reduce ? 0 : ts / 1000); sc?.draw(ts / 1000);
  })(0);

  return { mount(cv) { sc?.stop(); sc = scope(cv); }, unmount() { sc?.stop(); sc = null; } };
}
