let ac, noise, last = 0;
export function snd(type, S) {
  if (S.sound === 'off' || !S.vol) return;
  const n = performance.now(); if (n - last < 15) return; last = n;
  ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
  if (!noise) { noise = ac.createBuffer(1, 4410, 44100); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const t = ac.currentTime, vol = S.vol / 100 * .5;
  const env = (g, dur) => { g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur); };
  const tone = (ty, a, b, dur) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = ty; o.frequency.setValueAtTime(a, t); o.frequency.exponentialRampToValueAtTime(b, t + dur); env(g, dur); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + dur); };
  if (type === 'err') return tone('square', 170, 90, .09);
  if (type === 'back') return tone('triangle', 420, 240, .06);
  const [f, q, dur] = {blue: [3800, 6, .05], brown: [2200, 3, .06], red: [1100, 1.5, .08]}[S.sound] || [2200, 3, .06];
  const src = ac.createBufferSource(), bp = ac.createBiquadFilter(), g = ac.createGain();
  src.buffer = noise; bp.type = 'bandpass'; bp.frequency.value = f * (.9 + Math.random() * .2); bp.Q.value = q; env(g, dur);
  src.connect(bp).connect(g).connect(ac.destination); src.start(t); tone('sine', 140, 60, .05);
  if (S.sound === 'blue') { const c = ac.createBufferSource(), g2 = ac.createGain(); c.buffer = noise; g2.gain.setValueAtTime(vol * .8, t + .02); g2.gain.exponentialRampToValueAtTime(.001, t + .04); c.connect(g2).connect(ac.destination); c.start(t + .02); }
}
