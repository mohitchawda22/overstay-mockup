export const COLORS = ['#ffd27a', '#ff8fa0', '#b9b4ff'];
export const LAYERS = ['Opening', 'Heart', 'Base'];

// `t` runs from 0 (just sprayed) to 12. It only shapes the curves; no wear time is claimed.
const levels = t => {
  const fade = Math.max(0, 1 - Math.pow(t / 14, 3));
  return [Math.exp(-Math.pow(t / 1.8, 2)), 0.85 * Math.exp(-Math.pow((t - 4) / 2.6, 2)), 0.72 * (1 - Math.exp(-t / 3)) * fade];
};
export const leadLayer = t => {
  const v = levels(t);
  return v.indexOf(Math.max(...v));
};

const X = t => (t / 12) * 600;
const Y = v => 118 - v * 110;
const path = i =>
  Array.from({ length: 61 }, (_, n) => `${n ? 'L' : 'M'}${X(n / 5).toFixed(1)} ${Y(levels(n / 5)[i]).toFixed(1)}`).join('');

export default function WearChart({ t }) {
  return (
    <svg className="chart" viewBox="0 0 600 120" preserveAspectRatio="none" aria-hidden="true">
      {COLORS.map((c, i) => (
        <g key={c}>
          <path d={path(i) + 'L600 118L0 118Z'} fill={c} fillOpacity="0.14" />
          <path d={path(i)} fill="none" stroke={c} strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </g>
      ))}
      <line x1={X(t)} x2={X(t)} y1="0" y2="118" stroke="#fbf9f6" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
