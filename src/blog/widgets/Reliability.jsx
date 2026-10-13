import { useId, useState } from 'react';
import { passAtK, passHatK, runsNeeded } from '../agent';
import { Lab, Segments } from './ui';

const MARGINS = [{ id: 0.1, label: '±10%' }, { id: 0.05, label: '±5%' }, { id: 0.02, label: '±2%' }];
// Never round a probability to a certainty: 99.999999% is shown as “>99.99%”, not 100%.
const pct = (x) => (x > 0.9999 ? '>99.99%' : x < 0.0001 ? '<0.01%' : `${(x * 100).toFixed(x > 0.999 || x < 0.001 ? 2 : 1)}%`);

/** How often a run passes, against how often every one of k runs passes. And how many runs it takes to know. */
export default function Reliability() {
  const [p, setP] = useState(90);
  const [k, setK] = useState(8);
  const [m, setM] = useState(0.05);
  const pid = useId(); const kid = useId();
  const pr = p / 100;
  const bars = Array.from({ length: 20 }, (_, i) => passHatK(pr, i + 1));
  const W = 560; const H = 160; const L = 38; const bw = (W - L) / 20;

  return (
    <Lab title="Once is not a test result" tone="teal" className="rel">
      <div className="rel__controls">
        <label htmlFor={pid}>One run passes <b className="num">{p.toFixed(p % 1 ? 1 : 0)}%</b> of the time</label>
        <input id={pid} type="range" min="50" max="99.9" step="0.1" value={p} onChange={(e) => setP(Number(e.target.value))} />
        <label htmlFor={kid}>The customer comes back <b className="num">{k}</b> {k === 1 ? 'time' : 'times'}</label>
        <input id={kid} type="range" min="1" max="20" step="1" value={k} onChange={(e) => setK(Number(e.target.value))} />
      </div>
      <div className="rel__out">
        <div className="meter2"><span className="meter2__n num">{pct(passAtK(pr, k))}</span><span className="meter2__k">at least one of {k} runs passes <small>pass@{k}: what a demo shows</small></span></div>
        <div className="meter2 is-hot"><span className="meter2__n num">{pct(passHatK(pr, k))}</span><span className="meter2__k">all {k} runs pass <small>pass^{k}: what a regular customer gets</small></span></div>
      </div>
      <figure className="rel__chart">
        <svg viewBox={`0 0 ${W} ${H + 26}`} role="img" aria-label={`Chance that every run passes, for 1 to 20 runs, at ${p}% per run`}>
          {[0.25, 0.5, 0.75, 1].map((y) => (
            <g key={y}>
              <line x1={L} x2={W} y1={H - y * H} y2={H - y * H} className="rel__grid" />
              <text x={L - 6} y={H - y * H + 4} textAnchor="end" className="rel__tick">{y * 100}%</text>
            </g>
          ))}
          {bars.map((v, i) => (
            <rect key={i} x={L + i * bw + 3} width={bw - 6} y={H - v * H} height={Math.max(1, v * H)} className={i + 1 === k ? 'rel__bar is-k' : 'rel__bar'} rx="3" />
          ))}
          {[1, 5, 10, 15, 20].map((n) => <text key={n} x={L + (n - 0.5) * bw} y={H + 18} textAnchor="middle" className="rel__tick">{n}</text>)}
        </svg>
        <figcaption>Chance that every run passes, by number of runs. The highlighted bar is your {k}.</figcaption>
      </figure>
      <div className="rel__n">
        <p>To measure a pass rate within</p>
        <Segments label="Margin of error" value={m} options={MARGINS} onChange={setM} small />
        <p>you need about <b className="num">{runsNeeded(m, pr).toLocaleString('en-US')}</b> runs at {p}% ({runsNeeded(m).toLocaleString('en-US')} if you have no idea yet), at 95% confidence.</p>
      </div>
    </Lab>
  );
}
