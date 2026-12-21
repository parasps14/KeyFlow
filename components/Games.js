'use client';
import {useEffect, useRef, useState} from 'react';
import {pick, poolOf} from '../lib/data';
import {snd} from '../lib/sound';
import {useKeys, useRerender} from '../lib/hooks';

const P = ({w}) => <><b>{w.s.slice(0, w.p)}</b>{w.s.slice(w.p)}</>;
const words = S => poolOf(S).filter(w => w.length > 2);
// opts = {caps, nums}: the two tick boxes shown in every game's header
const makeWord = (S, o) => { let w = pick(words(S)); if (o.nums && Math.random() < .25) w = String(100 + Math.random() * 8900 | 0); else if (o.caps && Math.random() < .3) w = w[0].toUpperCase() + w.slice(1); return w; };
const letterPool = o => [...('abcdefghijklmnopqrstuvwxyz' + (o.caps ? 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' : '') + (o.nums ? '0123456789' : ''))];

function Stack({S, opts, end}) {
  const re = useRerender(), box = useRef(), g = useRef({pile: [], cur: null, y: -48, n: 0, v: 40, ok: 0, keys: 0, t0: 0, cleared: 0, score: 0, wait: .8});
  const wpm = x => x.t0 ? Math.round(x.ok / 5 / (Math.max((performance.now() - x.t0) / 1000, 3) / 60)) : 0;
  useEffect(() => { let raf, last = performance.now();
    const f = t => { const x = g.current, dt = Math.min(.05, (t - last) / 1000); last = t;
      if (!x.cur) { if ((x.wait -= dt) <= 0) { x.cur = {s: makeWord(S, opts.current), p: 0}; x.y = -48; x.n++; x.v = Math.min(280, x.v + 5); } }
      else {
        x.y += x.v * dt;                       // starts slow, faster with every word
        if (x.y >= box.current.clientHeight - 4 - x.pile.length * 46 - 44) {
          x.pile.push(x.cur.s); x.cur = null; x.wait = 1; x.v = Math.max(35, x.v * .75);   // a landed word slows the fall so you can catch up
          snd('err', S);
          if (x.pile.length >= 7) { re(); return end(x.score, {wpm: wpm(x), acc: x.keys ? Math.round(x.ok / x.keys * 100) : 100, words: x.cleared}); }
        }
      }
      re(); raf = requestAnimationFrame(f); };
    raf = requestAnimationFrame(f); return () => cancelAnimationFrame(raf); }, []); // eslint-disable-line
  useKeys(e => { const x = g.current, w = x.cur; if (!w || e.key.length !== 1) return; e.preventDefault();
    if (!x.t0) x.t0 = performance.now(); x.keys++;
    if (e.key === w.s[w.p]) { x.ok++; snd('key', S); if (++w.p === w.s.length) { x.score += w.s.length * 10; x.cleared++; x.cur = null; x.wait = .5; } } else snd('err', S);
    re(); });
  const x = g.current;
  return <><div className="hud">Score {x.score} · WPM {wpm(x)} · Bucket {x.pile.length}/7</div>
    <div className="stackbox" ref={box}>{[...x.pile].reverse().map((w, i) => <div key={x.pile.length - i} className="sw">{w}</div>)}
      {x.cur && <div className="sw act fall" style={{transform: `translateY(${x.y}px)`}}><P w={x.cur} /></div>}</div></>;
}
function Rain({S, opts, end}) {
  const re = useRerender(), box = useRef(), g = useRef({ws: [], lock: null, lives: 3, score: 0, sp: 0, id: 0});
  useEffect(() => { let raf, last = performance.now();
    const f = t => { const x = g.current, dt = Math.min(.05, (t - last) / 1000), h = box.current.clientHeight - 36; last = t;
      if ((x.sp -= dt) <= 0) { x.ws.push({s: makeWord(S, opts.current), p: 0, y: 0, x: Math.random() * 76 + 2, id: x.id++}); x.sp = Math.max(.8, 2 - x.score / 1200); }
      for (const w of [...x.ws]) { w.y += (45 + x.score / 25) * dt; if (w.y > h) { x.ws = x.ws.filter(a => a !== w); if (x.lock === w) x.lock = null; snd('err', S); if (--x.lives <= 0) return end(x.score); } }
      re(); raf = requestAnimationFrame(f); };
    raf = requestAnimationFrame(f); return () => cancelAnimationFrame(raf); }, []); // eslint-disable-line
  useKeys(e => { if (e.key.length !== 1) return; e.preventDefault(); const x = g.current;
    const w = x.lock || x.ws.filter(a => a.s[0] === e.key).sort((a, b) => b.y - a.y)[0];
    if (!w || w.s[w.p] !== e.key) return snd('err', S);
    x.lock = w; w.p++; snd('key', S); if (w.p === w.s.length) { x.score += w.s.length * 10; x.ws = x.ws.filter(a => a !== w); x.lock = null; } re(); });
  const x = g.current;
  return <div ref={box} style={{height: '100%'}}><div className="hud">Score {x.score} · {'♥'.repeat(x.lives)}</div>
    {x.ws.map(w => <span key={w.id} className={'rw' + (w === x.lock ? ' lock' : '')} style={{left: w.x + '%', transform: `translateY(${w.y}px)`}}><P w={w} /></span>)}</div>;
}
const nw = (mk, o) => ({s: Array.from({length: 5}, () => { let c = pick(Math.random() < .65 ? mk : [...('abcdefghijklmnopqrstuvwxyz' + (o.nums ? '0123456789' : ''))]); if (o.caps && /[a-z]/.test(c) && Math.random() < .3) c = c.toUpperCase(); return c; }).join(''), p: 0});
function Drill({S, opts, end}) {
  const re = useRerender(), g = useRef(null);
  if (!g.current) { const h = JSON.parse(localStorage.getItem('kf_heat') || '{}'), e = Object.entries(h).filter(([k]) => /^\S$/.test(k)).sort((a, b) => b[1] - a[1]).slice(0, 5).map(x => x[0]);
    const mk = e.length ? e : [...'asdfjkl;']; g.current = {mk, known: e.length > 0, left: 45, combo: 0, score: 0, w: nw(mk, opts.current)}; }
  useEffect(() => { const id = setInterval(() => { const x = g.current; if (--x.left <= 0) { clearInterval(id); end(x.score); } else re(); }, 1000); return () => clearInterval(id); }, []); // eslint-disable-line
  useKeys(e => { if (e.key.length !== 1) return; e.preventDefault(); const x = g.current, w = x.w;
    if (e.key === w.s[w.p]) { snd('key', S); x.combo++; if (++w.p === w.s.length) { x.score += 10 * (1 + (x.combo / 10 | 0)); x.w = nw(x.mk, opts.current); } } else { snd('err', S); x.combo = 0; } re(); });
  const x = g.current;
  return <><div className="hud">Score {x.score} · {x.left}s · combo {x.combo}</div>
    <div className="drill"><p>{x.known ? 'Your most-missed keys' : 'Home-row warm-up (no mistakes recorded yet)'}: {x.mk.map(k => <kbd key={k}>{k}</kbd>)}</p><div className="big"><P w={x.w} /></div></div></>;
}
function Letters({S, opts, end}) {
  const re = useRerender(), box = useRef(), g = useRef({bs: [], lives: 3, score: 0, sp: 0, id: 0, ok: 0, keys: 0, t0: 0});
  useEffect(() => { let raf, last = performance.now();
    const f = t => { const x = g.current, dt = Math.min(.05, (t - last) / 1000), el = box.current; last = t;
      if ((x.sp -= dt) <= 0) { x.bs.push({c: pick(letterPool(opts.current)), y: -60, x: 8 + Math.random() * Math.max(10, el.clientWidth - 76), id: x.id++}); x.sp = Math.max(.55, 1.5 - x.score / 1500); }
      for (const b of [...x.bs]) { b.y += (50 + x.score / 20) * dt;
        if (b.y > el.clientHeight - 60) { x.bs = x.bs.filter(a => a !== b); snd('err', S);
          if (--x.lives <= 0) { const m = Math.max((performance.now() - x.t0) / 1000, 3) / 60; return end(x.score, {wpm: x.t0 ? Math.round(x.ok / 5 / m) : 0, acc: x.keys ? Math.round(x.ok / x.keys * 100) : 100, words: x.ok, unit: 'Letters'}); } } }
      re(); raf = requestAnimationFrame(f); };
    raf = requestAnimationFrame(f); return () => cancelAnimationFrame(raf); }, []); // eslint-disable-line
  useKeys(e => { if (e.key.length !== 1) return; e.preventDefault(); const x = g.current; if (!x.t0) x.t0 = performance.now(); x.keys++;
    const b = x.bs.filter(a => a.c === e.key).sort((a, c) => c.y - a.y)[0];
    if (!b) return snd('err', S);
    x.ok++; x.score += 10; x.bs = x.bs.filter(a => a !== b); snd('key', S); re(); });
  const x = g.current;
  return <div ref={box} style={{height: '100%'}}><div className="hud">Score {x.score} · {'♥'.repeat(x.lives)} · {'a–z' + (opts.current.caps ? ' A–Z' : '') + (opts.current.nums ? ' 0–9' : '')}</div>
    {x.bs.map(b => <span key={b.id} className={'bub' + (b.c !== b.c.toLowerCase() ? ' cap' : /\d/.test(b.c) ? ' num' : '')} style={{left: b.x, transform: `translateY(${b.y}px)`}}>{b.c}</span>)}</div>;
}
function Queue({S, opts, end}) {
  const re = useRerender(), g = useRef(null);
  if (!g.current) g.current = {ws: Array.from({length: 8}, () => ({s: makeWord(S, opts.current), st: 0})), i: 0, p: 0, left: 60, t0: 0, ok: 0, keys: 0, score: 0, done: 0, skipped: 0};
  const finish = x => {
    const acc = x.keys ? Math.round(x.ok / x.keys * 100) : 100, lps = +(x.ok / 60).toFixed(1), q = (x.ok / 5) * acc / 100;
    const grade = q >= 50 ? 'A' : q >= 35 ? 'B' : q >= 20 ? 'C' : q >= 10 ? 'D' : 'F';
    const prev = JSON.parse(localStorage.getItem('kf_qbest') || '{}'), cur = {words: x.done, acc, lps, score: x.score}, pb = {}, nb = {...prev};
    for (const k in cur) { pb[k] = cur[k] > 0 && cur[k] > (prev[k] || 0); nb[k] = Math.max(prev[k] || 0, cur[k]); }
    localStorage.setItem('kf_qbest', JSON.stringify(nb));
    end(x.score, {title: "Time's up!", grade, rows: [['Words Typed', x.done, pb.words], ['Accuracy', acc + '%', pb.acc], ['Letters Per Second', lps, pb.lps], ['Final Score', x.score, pb.score, true]]});
  };
  useEffect(() => { const id = setInterval(() => { const x = g.current; if (!x.t0) return; if (--x.left <= 0) { clearInterval(id); finish(x); } else re(); }, 1000); return () => clearInterval(id); }, []); // eslint-disable-line
  useKeys(e => { if (e.key.length !== 1) return; e.preventDefault(); const x = g.current, w = x.ws[x.i]; if (x.left <= 0) return;
    if (!x.t0) x.t0 = performance.now(); x.keys++;
    if (e.key === w.s[x.p]) { x.ok++; snd('key', S); if (++x.p === w.s.length) { w.st = 1; x.done++; x.score += w.s.length * 10; x.i++; x.p = 0; } }
    else { snd('err', S); w.st = 2; x.skipped++; x.i++; x.p = 0; }          // one wrong letter skips the word
    while (x.ws.length < x.i + 8) x.ws.push({s: makeWord(S, opts.current), st: 0});
    re(); });
  const x = g.current;
  return <><div className="hud">Time {x.left}s · Score {x.score} · Skipped {x.skipped}{x.t0 ? '' : ' · timer starts when you type'}</div>
    <div className="queue">{[-2, -1, 0, 1, 2].map(d => { const w = x.ws[x.i + d]; if (!w) return <div key={d} className="qw" />;
      return <div key={x.i + d} className={'qw ' + (d === 0 ? 'cur' : d < 0 ? (w.st === 1 ? 'done' : 'skip') : 'n' + d)}>
        {d === 0 ? <><b>{w.s.slice(0, x.p)}</b>{w.s.slice(x.p)}</> : w.s}{d < 0 && <i>{w.st === 1 ? '✓' : '✗'}</i>}</div>; })}</div></>;
}
const GAMES = {
  stack: {t: 'Word Stack', d: 'Words fall one by one into the bucket, faster each time. Type them before they land. A full bucket ends the game.', C: Stack},
  rain: {t: 'Word Rain', d: 'Type falling words before they hit the ground. Three misses and it is over.', C: Rain},
  queue: {t: 'Word Queue', d: 'Words scroll up one by one. One wrong letter skips the word. You have one minute.', C: Queue},
  letters: {t: 'Letter Rain', d: 'Pop the falling bubbles by typing their letters. Tick capital letters or numbers inside the game.', C: Letters},
  drill: {t: 'Weak-Key Drill', d: '45 seconds of letters from your most-mistyped keys. Build a combo.', C: Drill}
};
export default function Games({S}) {
  const [caps, setCaps] = useState(false), [nums, setNums] = useState(false), [g, setG] = useState(null), [over, setOver] = useState(null), [k, setK] = useState(0), [best, setBest] = useState({});
  useEffect(() => { setBest(JSON.parse(localStorage.getItem('kf_games') || '{}')); setCaps(localStorage.getItem('kf_caps') === '1'); setNums(localStorage.getItem('kf_nums') === '1'); }, []);
  const opts = useRef({}); opts.current = {caps, nums};
  const end = (score, extra) => { const b = {...best}, nb = score > (b[g] || 0); if (nb) { b[g] = score; setBest(b); localStorage.setItem('kf_games', JSON.stringify(b)); } setOver({score, nb, extra}); };
  if (!g) return <><h2>Typing games</h2><div className="gcards">{Object.entries(GAMES).map(([id, o]) => <button key={id} className="gcard" onClick={() => { setG(id); setOver(null); }}><h3>{o.t}</h3><p>{o.d}</p><small>Best: {best[id] || 0}</small></button>)}</div></>;
  const C = GAMES[g].C;
  return <div className="panel"><div className="top"><b>{GAMES[g].t}</b><span className="opts">
      <label><input type="checkbox" checked={caps} onChange={e => { setCaps(e.target.checked); localStorage.setItem('kf_caps', e.target.checked ? '1' : '0'); e.target.blur(); }} /> Enable capital letters</label>
      <label><input type="checkbox" checked={nums} onChange={e => { setNums(e.target.checked); localStorage.setItem('kf_nums', e.target.checked ? '1' : '0'); e.target.blur(); }} /> Enable numbers</label></span>
      <button onClick={() => setG(null)}>Close</button></div>
    <div id="field">{over ? over.extra?.rows ? <div className="over res2"><h3>{over.extra.title}</h3>
      <div className="rtable">{over.extra.rows.map(([k, v, pb, hl]) => <div key={k} className={hl ? 'hl' : ''}><span>{k}:</span><b>{v}</b><em>{pb ? 'Personal Best!' : ''}</em></div>)}</div>
      <div className="grade">Grade: <b>{over.extra.grade}</b></div>
      <button className="primary" autoFocus onClick={() => { setOver(null); setK(k + 1); }}>Try again</button><button onClick={() => setG(null)}>Menu</button></div>
    : <div className="over"><h3>Game over</h3><p>Score {over.score}{over.nb ? ' · new best' : ''}</p>{over.extra && <div className="rs"><div><span>{over.extra.wpm}</span>WPM</div><div><span>{over.extra.acc}%</span>Accuracy</div><div><span>{over.extra.words}</span>{over.extra.unit || 'Words'}</div></div>}<button className="primary" autoFocus onClick={() => { setOver(null); setK(k + 1); }}>Play again</button></div> : <C key={k} S={S} end={end} opts={opts} />}</div></div>;
}
