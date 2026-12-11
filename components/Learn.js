import {LESSONS} from '../lib/data';
export default function Learn({les, start}) {
  return <>
    <h2>Learn touch typing <small>{Object.keys(les).length * 10}% complete</small></h2>
    <p className="hint">Lessons open in the typing view with the keyboard and finger guide. Reach 90% accuracy to unlock the next one.</p>
    <div className="gcards">{LESSONS.map(l => { const open = l.n === 0 || les[l.n - 1] !== undefined, b = les[l.n];
      return <button key={l.n} className="gcard" disabled={!open} onClick={() => start(l)}><h3>{l.n + 1}. {l.t}</h3><p>{l.info}</p><small>{b !== undefined ? `Passed · best accuracy ${b}%` : open ? 'Ready · reach 90% accuracy' : 'Locked'}</small></button>; })}</div>
  </>;
}
