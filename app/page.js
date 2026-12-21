'use client';
import {useEffect, useState} from 'react';
import {DEF, LESSONS} from '../lib/data';
import {MobileInput} from '../lib/hooks';
import TypingTest from '../components/TypingTest';
import Learn from '../components/Learn';
import Games from '../components/Games';
import Coding from '../components/Coding';
import Progress from '../components/Progress';

const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const TABS = [['test', 'Typing Test'], ['learn', 'Learn Touch Typing'], ['code', 'Coding'], ['games', 'Play Games'], ['progress', 'Progress']];

export default function Page() {
  const [tab, setTab] = useState('test'), [S, setS] = useState(DEF), [hist, setHist] = useState([]), [heat, setHeat] = useState({}), [les, setLes] = useState({});
  const [snippet, setSnippet] = useState(null), [cb, setCb] = useState({}), [lesson, setLesson] = useState(null), [note, setNote] = useState(''), [ready, setReady] = useState(false), [open, setOpen] = useState(false);
  const set = (k, v) => setS(p => ({...p, ...(typeof k === 'object' ? k : {[k]: v})}));
  useEffect(() => { setS(s => ({...s, ...load('kf_set', {}), mode: 'time', amt: 60})); setHist(load('kf_hist', [])); setHeat(load('kf_heat', {})); setLes(load('kf_les', {})); setCb(load('kf_code', {})); setReady(true); }, []);
  useEffect(() => { if (!ready) return; save('kf_set', S); document.documentElement.dataset.theme = S.theme; document.documentElement.style.setProperty('--accent', S.accent); }, [S, ready]);

  useEffect(() => {   // offline support: register the service worker and store the loaded files
    if (!('serviceWorker' in navigator)) return;
    navigator.serviceWorker.register('/sw.js').then(() => navigator.serviceWorker.ready).then(reg => {
      const urls = performance.getEntriesByType('resource').map(r => r.name).filter(u => u.startsWith(location.origin));
      reg.active?.postMessage({type: 'CACHE', urls: [location.origin + '/', ...urls]});
    }).catch(() => {});
  }, []);

  const done = (r, errs) => {
    const h = [...hist, {...r, samples: undefined}].slice(-300); setHist(h); save('kf_hist', h);
    const m = {...heat}; for (const k in errs) m[k] = (m[k] || 0) + errs[k]; setHeat(m); save('kf_heat', m);
    if (tab === 'code') { const c = {...cb, [snippet.id]: Math.max(cb[snippet.id] || 0, r.wpm)}; setCb(c); save('kf_code', c); return; }
    if (!lesson) return setNote('');
    if (r.acc >= 90) { const l = {...les, [lesson.n]: Math.max(les[lesson.n] || 0, r.acc)}; setLes(l); save('kf_les', l); setNote(`Lesson ${lesson.n + 1} passed – the next lesson is unlocked.`); }
    else setNote('Reach 90% accuracy to pass. Press Enter to try again.');
  };
  const n = hist.length, avg = k => n ? Math.round(hist.reduce((a, b) => a + b[k], 0) / n) : 0;
  if (!ready) return <main><h1>KeyFlow – Free Touch Typing Trainer</h1><p className="hint">Typing speed test, touch typing lessons, C and C++ coding practice and typing games. Loading…</p></main>;
  return <>
    <header className="nav"><a href="/" className="logo" title="Refresh" onClick={e => { e.preventDefault(); window.location.reload(); }} style={{cursor: 'pointer', textDecoration: 'none'}}><img src="/logo.svg" alt="" width="32" height="32" style={{verticalAlign: 'middle', marginRight: 8}} /><span>keyflow</span></a>
      <nav>{TABS.map(([id, l]) => <button key={id} className={tab === id ? 'on' : ''} onClick={() => setTab(id)}>{l}</button>)}
        <button onClick={() => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()}>Fullscreen</button>
        <button onClick={() => setOpen(true)}>Settings</button></nav></header>
    <main>
      {(tab === 'test' || tab === 'progress') && <section className="cards">{[['Tests done', n], ['Best WPM', Math.max(0, ...hist.map(h => h.wpm))], ['Avg accuracy', avg('acc') + '%'], ['Consistency', avg('cons') + '%']].map(([k, v]) => <div key={k}><span>{v}</span>{k}</div>)}</section>}
      <section key={tab} className="fade">
        {tab === 'test' && <TypingTest S={S} set={set} lesson={lesson} onDone={done} exitLesson={() => setLesson(null)} onNextLesson={() => { setNote(''); if (lesson.n < 9) setLesson(LESSONS[lesson.n + 1]); else { setLesson(null); setTab('learn'); } }} note={note} paused={open} />}
        {tab === 'learn' && <Learn les={les} start={l => { setLesson(l); setNote(''); setTab('test'); }} />}
        {tab === 'code' && (snippet ? <TypingTest key={snippet.id} S={S} set={set} snippet={snippet} onDone={done} exitSnippet={() => setSnippet(null)} note="" paused={open} /> : <Coding best={cb} start={setSnippet} />)}
        {tab === 'games' && <Games S={S} />}
        {tab === 'progress' && <Progress hist={hist} heat={heat} />}
      </section>
    </main>
    {['test', 'code', 'games'].includes(tab) && <MobileInput />}
    {open && <div className="modal" onClick={() => setOpen(false)}><div className="pop" onClick={e => e.stopPropagation()}><h2>Settings</h2><div className="form">
      <label>Theme<select value={S.theme} onChange={e => set('theme', e.target.value)}><option value="dark">Dark</option><option value="light">Light</option><option value="amoled">AMOLED black</option></select></label>
      <label>Accent<input type="color" value={S.accent} onChange={e => set('accent', e.target.value)} /></label>
      <label>Difficulty<select value={S.diff} onChange={e => set('diff', e.target.value)}><option value="easy">Beginner</option><option value="normal">Intermediate</option><option value="hard">Advanced</option></select></label>
      <label>Key sound<select value={S.sound} onChange={e => set('sound', e.target.value)}><option value="blue">Blue – clicky</option><option value="brown">Brown – tactile</option><option value="red">Red – soft</option><option value="off">Silent</option></select></label>
      <label>Volume<input type="range" min="0" max="100" value={S.vol} onChange={e => set('vol', +e.target.value)} /></label>
      <label><input type="checkbox" checked={S.kb} onChange={e => set('kb', e.target.checked)} /> Virtual keyboard</label>
      <label><input type="checkbox" checked={S.fingers} onChange={e => set('fingers', e.target.checked)} /> Finger animation</label>
    </div><button onClick={() => setS(DEF)}>Reset all</button> <button className="primary" onClick={() => setOpen(false)}>Done</button></div></div>}
  </>;
}
