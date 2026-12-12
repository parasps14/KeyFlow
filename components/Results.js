import ResultChart from './ResultChart';
export default function Results({r, kind, note, again, repeat, nextLabel = 'Next test'}) {
  return <div className="rpage"><div className="rwrap">
    <div className="rleft"><div><small>wpm</small><b>{r.wpm}</b></div><div><small>acc</small><b>{r.acc}%</b></div></div>
    <ResultChart samples={r.samples} />
    <div className="rrow">
      <div><small>test type</small><p>{kind[0]}<br />{kind[1]}</p></div>
      <div><small>raw</small><b>{r.raw}</b></div>
      <div><small>characters</small><b title="correct / incorrect">{r.ok}/{r.bad}</b></div>
      <div><small>consistency</small><b>{r.cons}%</b></div>
      <div><small>time</small><b>{r.dur}s</b></div>
    </div>
    <p className="hint rsub">{r.cw} words correct · {r.iw} incorrect · {r.mis} mistakes · {r.back} backspaces</p>
    {note && <p className="hint rsub">{note}</p>}
    <div className="racts"><button className="primary" onClick={again}>{nextLabel}</button><button onClick={repeat}>Repeat test</button></div>
    <p className="hint rsub"><kbd>Enter</kbd> · <kbd>Tab</kbd> · <kbd>Esc</kbd> {nextLabel}</p>
  </div></div>;
}
