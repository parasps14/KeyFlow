import Keyboard from './Keyboard';
import Spark from './Spark';
export default function Progress({hist, heat}) {
  const h = hist.slice(-30), mx = k => Math.max(0, ...hist.map(x => x[k])), secs = hist.reduce((a, b) => a + b.dur, 0), words = hist.reduce((a, b) => a + b.cw, 0);
  return <>
    <h2>Your progress</h2>
    <div className="grid2">
      <div className="panel"><h3>Last 30 tests</h3><Spark series={[{d: h.map(x => x.wpm), c: 'var(--accent)'}, {d: h.map(x => x.acc), c: 'var(--ok)'}]} /><p className="hint">Yellow: WPM · Green: accuracy</p></div>
      <div className="panel"><h3>Mistake heatmap</h3><Keyboard mini heat={heat} /></div>
    </div>
    <p className="hint">{hist.length ? `Best WPM ${mx('wpm')} · Best accuracy ${mx('acc')}% · Longest test ${mx('dur')}s · Total time ${Math.round(secs / 60)} min · Words typed ${words}` : 'Finish a test to see your records.'}</p>
  </>;
}
