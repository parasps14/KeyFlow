export default function Spark({series}) {
  const n = Math.max(2, ...series.map(s => s.d.length));
  return <svg viewBox="0 0 400 140" className="spark" role="img" aria-label="chart">
    {series.map((s, k) => { const mx = Math.max(10, ...s.d); return <polyline key={k} fill="none" stroke={s.c} strokeWidth="2.5" strokeLinejoin="round" points={s.d.map((v, i) => `${i / (n - 1) * 390 + 5},${130 - v / mx * 120}`).join(' ')} />; })}
  </svg>;
}
