export const COLORS = ['#ffd27a', '#ff8fa0', '#b9b4ff'];

const levels = (t, hours) => {
  const fade = Math.max(0, 1 - Math.pow(t / (hours + 1), 3));
  return [Math.exp(-Math.pow(t / 0.9, 2)), 0.85 * Math.exp(-Math.pow((t - 2.2) / 2, 2)), 0.72 * (1 - Math.exp(-t / 1.6)) * fade];
};
export const leadLayer = (t, hours) => {
  const v = levels(t, hours);
  return v.indexOf(Math.max(...v));
};

const X = t => (t / 12) * 600;
const Y = v => 118 - v * 110;
const path = (i, hours) =>
  Array.from({ length: 61 }, (_, n) => `${n ? 'L' : 'M'}${X(n / 5).toFixed(1)} ${Y(levels(n / 5, hours)[i]).toFixed(1)}`).join('');

export default function WearChart({ t, hours }) {
  return (
    <svg className="chart" viewBox="0 0 600 120" preserveAspectRatio="none" aria-hidden="true">
      {COLORS.map((c, i) => (
        <g key={c}>
          <path d={path(i, hours) + 'L600 118L0 118Z'} fill={c} fillOpacity="0.14" />
          <path d={path(i, hours)} fill="none" stroke={c} strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </g>
      ))}
      <line x1={X(t)} x2={X(t)} y1="0" y2="118" stroke="#fbf9f6" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
