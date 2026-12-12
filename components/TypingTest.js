'use client';
import {memo, useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react';
import {gen} from '../lib/data';
import {snd} from '../lib/sound';
import {useKeys, useRerender, useTouch} from '../lib/hooks';
import Keyboard from './Keyboard';
import Results from './Results';

const Text = memo(function Text({text, typed}) {
  let o = 0;
  return <div id="text">{text.split(/(?<=[ \n])/).map((tok, wi) => { const s = o; o += tok.length;
    return <span key={wi}><span className="w">{[...tok].map((c, j) => { const i = s + j;
      return <i key={j} className={i < typed.length ? (typed[i] === c ? 'ok' : 'bad') : i === typed.length ? 'cur' : ''}>{c === '\n' ? '↵' : c}</i>; })}</span>{tok.endsWith('\n') && <br />}</span>; })}</div>;
});
const stats = (s, el) => { const ok = [...s.typed].filter((c, i) => c === s.text[i]).length, m = Math.max(el, .5) / 60;
  return {ok, bad: s.typed.length - ok, wpm: Math.round(ok / 5 / m), raw: Math.round(s.ks / 5 / m), acc: s.ks ? Math.round(ok / s.ks * 100) : 100}; };

export default function TypingTest({S, set, lesson, snippet, exitSnippet, onDone, exitLesson, onNextLesson, note, paused}) {
  const re = useRerender(), touch = useTouch(), [seed, setSeed] = useState(0), box = useRef(), tab = useRef(false), fin = useRef();
  const mode = lesson || snippet ? 'words' : S.mode, amt = lesson ? 25 : snippet ? snippet.code.length : S.amt, again = () => lesson && s.res && s.res.acc >= 90 ? onNextLesson() : setSeed(x => x + 1);   // passed lesson -> next lesson
  const text = useMemo(() => snippet ? snippet.code : gen(mode === 'words' ? amt : 400, S, lesson).join(' '), [seed, mode, amt, S.diff, S.punct, S.nums, S.caps, lesson, snippet]); // eslint-disable-line
  const g = useRef({});
  if (g.current.text !== text) g.current = {text, typed: '', t0: 0, ks: 0, mis: 0, back: 0, errs: {}, samples: [], lastMis: 0, res: null};
  const s = g.current, now = s.t0 ? (s.res ? s.res.dur : (performance.now() - s.t0) / 1000) : 0;

  const repeat = () => { g.current = {text, typed: '', t0: 0, ks: 0, mis: 0, back: 0, errs: {}, samples: [], lastMis: 0, res: null}; re(); };
  const finish = () => {
    if (s.res) return;
    let el = (performance.now() - s.t0) / 1000; if (mode === 'time') el = Math.min(el, amt);
    const a = stats(s, el), rs = s.samples.map(x => x.raw), mean = rs.reduce((x, y) => x + y, 0) / (rs.length || 1);
    const sd = Math.sqrt(rs.reduce((x, y) => x + (y - mean) ** 2, 0) / (rs.length || 1));
    let cw = 0, iw = 0, o = 0;
    text.split(/(?<=[ \n])/).forEach(w => { const t = s.typed.slice(o, o + w.length); if (t.length === w.length) t === w ? cw++ : iw++; else if (t.length) iw++; o += w.length; });
    s.res = {...a, dur: Math.round(el), cons: mean ? Math.max(0, Math.round(100 * (1 - sd / mean))) : 0, cw, iw, mis: s.mis, back: s.back, samples: s.samples, d: Date.now(), at: performance.now(), mode, amt};
    onDone(s.res, s.errs); re();
  };
  fin.current = finish;
  useEffect(() => { const id = setInterval(() => { const x = g.current; if (!x.t0 || x.res) return;
    const el = (performance.now() - x.t0) / 1000; if (Math.floor(el) > x.samples.length) { const a = stats(x, el); x.samples.push({wpm: a.wpm, raw: a.raw, err: x.mis - x.lastMis}); x.lastMis = x.mis; }
    if (mode === 'time' && el >= amt) fin.current(); re(); }, 100); return () => clearInterval(id); }, [mode, amt, re]);
  useLayoutEffect(() => {
    const v = box.current, c = v?.querySelector('.cur'); if (!c) return;
    if (snippet) { if (c.offsetTop < v.scrollTop || c.offsetTop + c.offsetHeight > v.scrollTop + v.clientHeight) v.scrollTop = Math.max(0, c.offsetTop - v.clientHeight / 2); }   // code: real scrolling, follows the cursor
    else v.firstChild.style.transform = `translateY(${-Math.max(0, c.offsetTop - c.offsetHeight * 1.2)}px)`;
  }, [s.typed.length, text]); // eslint-disable-line

  useKeys(e => {
    if (paused || e.target.closest?.('input,select,textarea')) return;
    if (s.res) { if (performance.now() - s.res.at < 700) return;   // ignore keys typed right as the test ends
      if (['Enter', 'Escape', 'Tab'].includes(e.key)) { e.preventDefault(); again(); } return; }
    if (e.key === 'Tab') { e.preventDefault(); tab.current = true; return; }
    const t = tab.current; tab.current = false;
    if (e.key === 'Escape' || (e.key === 'Enter' && t)) return again();
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Backspace') { e.preventDefault(); if (s.typed) { s.typed = s.typed.slice(0, -1); s.back++; snd('back', S); re(); } return; }
    const key = e.key === 'Enter' ? (snippet ? '\n' : '') : e.key; if (key.length !== 1) return;
    e.preventDefault(); if (!s.t0) s.t0 = performance.now();
    const want = s.text[s.typed.length]; s.ks++;
    if (!snippet && key === ' ' && want !== ' ') {                         // skip the rest of the word
      const j = s.text.indexOf(' ', s.typed.length), to = j < 0 ? s.text.length : j;
      s.mis += to - s.typed.length; s.typed += '\0'.repeat(to - s.typed.length) + (j < 0 ? '' : ' '); snd('err', S);
    } else { const ok = key === want; if (!ok) { s.mis++; const k = want.toLowerCase(); s.errs[k] = (s.errs[k] || 0) + 1; } snd(ok ? 'key' : 'err', S); s.typed += key; }
    if (s.typed.length >= s.text.length) finish();
    re();
  });

  const st = s.res || stats(s, now), r = s.res, wc = s.typed.split(' ').length - 1;
  return <>
    {snippet ? <div className="bar" id="lessonBar"><b>{snippet.title}</b><span>{snippet.lang} · type each line without indentation and press Enter at the end of every line</span><button onClick={exitSnippet}>Back to programs</button></div> : lesson ? <div className="bar" id="lessonBar"><b>Lesson {lesson.n + 1}: {lesson.t}</b><span>{lesson.info}</span><button onClick={exitLesson}>Exit lesson</button></div>
    : <div className="bar">
        <div className="seg">{['time', 'words'].map(m => <button key={m} className={S.mode === m ? 'on' : ''} onClick={() => set({mode: m, amt: m === 'time' ? 60 : 25})}>{m}</button>)}</div>
        <div className="seg">{(S.mode === 'time' ? [15, 30, 60, 120, 300] : [10, 25, 50, 100, 200]).map(a => <button key={a} className={S.amt === a ? 'on' : ''} onClick={() => set('amt', a)}>{a}</button>)}</div>
        {[['punct', 'punctuation'], ['nums', 'numbers'], ['caps', 'capitals']].map(([k, l]) => <label key={k}><input type="checkbox" checked={S[k]} onChange={e => set(k, e.target.checked)} /> {l}</label>)}
      </div>}
    <div className="live">
      <span className="t">{mode === 'time' ? Math.max(0, Math.ceil(amt - now)) : snippet ? `${Math.round(s.typed.length / text.length * 100)}%` : `${wc}/${amt}`}</span>
      <svg className="ring" viewBox="0 0 36 36"><circle className="bg" cx="18" cy="18" r="15" /><circle className="fg" cx="18" cy="18" r="15" pathLength="100" strokeDasharray={`${Math.min(100, st.wpm / 1.5)} 100`} /></svg>
      <span>{st.wpm}<small>wpm</small></span><span>{st.acc}%<small>acc</small></span><button onClick={again} title="Restart" aria-label="Restart">↻</button>
    </div>
    <div id="viewport" ref={box} className={snippet ? 'code' : ''} tabIndex={snippet ? 0 : undefined}><Text text={text} typed={s.typed} /></div>
    {touch ? <p className="hint">Tap the text (or the ⌨ button) to open the keyboard, then start typing</p> : <p className="hint">Start typing to begin · <kbd>Tab</kbd>+<kbd>Enter</kbd> or <kbd>Esc</kbd> restarts</p>}
    {S.kb && !touch && <Keyboard ch={text[s.typed.length]} fingers={S.fingers} />}
    {r && <Results r={r} kind={snippet ? [snippet.title, snippet.lang] : [`${mode} ${amt}`, 'english']} note={note} again={again} repeat={repeat} nextLabel={lesson ? (r.acc >= 90 ? (lesson.n < 9 ? 'Next lesson →' : 'Finish lessons') : 'Try again') : 'Next test'} />}
  </>;
}
