import {COL, FM, FN, ROWOF, ROWS} from '../lib/data';
const FING = [[0,30,70],[1,80,92],[2,130,104],[3,180,92],[4,235,62],[5,325,62],[6,380,92],[7,430,104],[8,480,92],[9,530,70]];
const SH = Object.fromEntries(["{[","}]","(9",")0","<,",">.",":;","\"'","_-","+=","~`","!1","@2","#3","$4","%5","^6","&7","*8","?/","|\\"].map(p => [p[0], p[1]]));
export default function Keyboard({ch, fingers = true, heat, mini}) {
  const low = ch === '\n' ? 'enter' : ch === ' ' ? 'space' : SH[ch] || ch?.toLowerCase(), f = ch ? FM[low] : undefined;
  const shift = ch && (SH[ch] || /[A-Z]/.test(ch)) ? (f < 5 ? 'shiftr' : 'shiftl') : null;
  const mx = heat ? Math.max(1, ...Object.values(heat)) : 1;
  return <>
    <div id={mini ? undefined : 'kb'} className={mini ? 'kbmini' : ''}>
      {ROWS.map((r, i) => <div className="row" key={i}>{r.split(' ').map(t => {
        const [l, w] = t.split(':'), k = l.toLowerCase(), v = heat?.[k === 'space' ? ' ' : k];
        return <b key={k} className={'k' + (k === low || k === shift ? ' next' : '')} style={{flex: w || 1, '--c': COL[FM[k]], ...(v ? {background: `rgba(229,72,77,${.2 + .8 * v / mx})`, color: '#fff'} : {})}}>{k === 'space' ? '' : l}</b>;
      })}</div>)}
    </div>
    {!mini && fingers && <svg id="hands" viewBox="0 0 580 190" aria-hidden="true">
      <rect className="palm" x="25" y="110" width="215" height="70" rx="30" /><rect className="palm" x="320" y="110" width="235" height="70" rx="30" />
      {FING.map(([i, x, h]) => <rect key={i} className={'f' + (i === f ? ' on' : '')} x={x} y={120 - h} width="36" height={h + 30} rx="16" style={{'--c': COL[i], transform: i === f ? `translateY(${[-34, -18, 0, 18, 0][ROWOF[low] ?? 2]}px)` : undefined}} />)}
    </svg>}
    {!mini && <p className="hint">{f !== undefined ? 'Use: ' + FN[f] + (shift ? ' + opposite Shift' : '') : '\u00a0'}</p>}
  </>;
}
