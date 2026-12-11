'use client';
import {useState} from 'react';
import {SNIPPETS} from '../lib/snippets';
export default function Coding({start, best}) {
  const [lang, setLang] = useState('All'), langs = ['All', ...new Set(SNIPPETS.map(s => s.lang))];
  return <>
    <h2>Coding practice <small>type real DSA programs in C and C++</small></h2>
    <p className="hint">Type each line without indentation and press Enter at the end of every line. Brackets, quotes and symbols train your Shift fingers.</p>
    <div className="bar" style={{marginBottom: 14}}><div className="seg">{langs.map(l => <button key={l} className={lang === l ? 'on' : ''} onClick={() => setLang(l)}>{l}</button>)}</div></div>
    <div className="gcards">{SNIPPETS.filter(s => lang === 'All' || s.lang === lang).map(s => <button key={s.id} className="gcard" onClick={() => start(s)}><h3>{s.title}</h3><p>{s.desc}</p><small>{s.lang} · {s.code.split('\n').length} lines · Best: {best[s.id] || 0} WPM</small></button>)}</div>
  </>;
}
