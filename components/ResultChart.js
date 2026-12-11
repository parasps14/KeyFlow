export default function ResultChart({samples}) {
  const W = 760, H = 240, L = 44, R = 36, T = 14, B = 26, n = Math.max(2, samples.length);
  const top = Math.ceil(Math.max(20, ...samples.map(s => Math.max(s.wpm, s.raw))) / 20) * 20, em = Math.max(4, ...samples.map(s => s.err));
  const x = i => L + i / (n - 1) * (W - L - R), y = v => T + (1 - v / top) * (H - T - B), ye = v => T + (1 - v / em) * (H - T - B);
  const pts = k => samples.map((s, i) => `${x(i)},${y(s[k])}`).join(' ');
  const step = Math.ceil(n / 15);
  return <svg viewBox={`0 0 ${W} ${H}`} className="rchart" role="img" aria-label="WPM over time">
    {[0, .25, .5, .75, 1].map(f => <g key={f}><line x1={L} x2={W - R} y1={y(top * f)} y2={y(top * f)} stroke="var(--dim)" opacity=".25" /><text x={L - 8} y={y(top * f) + 4} textAnchor="end">{Math.round(top * f)}</text></g>)}
    <text x={W - R + 8} y={T + 4}>{em}</text><text x={W - R + 8} y={H - B + 4}>0</text>
    {samples.map((s, i) => i % step === 0 && <text key={i} x={x(i)} y={H - 6} textAnchor="middle">{i + 1}</text>)}
    {samples.length > 1 && <>
      <polygon points={`${x(0)},${y(0)} ${pts('wpm')} ${x(samples.length - 1)},${y(0)}`} fill="var(--accent)" opacity=".15" />
      <polyline points={pts('raw')} fill="none" stroke="var(--dim)" strokeWidth="2" strokeDasharray="5 4" />
      <polyline points={pts('wpm')} fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinejoin="round" /></>}
    {samples.map((s, i) => s.err > 0 && <text key={'e' + i} x={x(i)} y={ye(s.err) + 5} textAnchor="middle" fill="var(--err)" fontSize="16">×</text>)}
  </svg>;
}
