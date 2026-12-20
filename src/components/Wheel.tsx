type Props = {
  values: number[]; // 0–1 за всяка област
  labels?: string[];
  size?: number;
  className?: string;
  highlight?: number[]; // кои сектори да са оранжеви (по подразбиране най-ниският)
};

/** Колелото на живота: по един сектор за всяка област. */
export default function Wheel({ values, labels, size = 400, className, highlight }: Props) {
  const c = size / 2;
  const R = size / 2 - (labels ? 62 : 10);
  const n = values.length;
  const step = (2 * Math.PI) / n;
  const min = Math.min(...values);
  const pt = (a: number, r: number) =>
    `${(c + r * Math.cos(a)).toFixed(1)},${(c + r * Math.sin(a)).toFixed(1)}`;

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className={className} role="img" aria-label="Колелото на живота">
      {[1, 2, 3, 4, 5].map((r) => (
        <circle key={r} cx={c} cy={c} r={(R * r) / 5} fill="none" stroke="var(--line)" />
      ))}
      {values.map((v, i) => {
        const a0 = -Math.PI / 2 + i * step + 0.02;
        const a1 = a0 + step - 0.04;
        const rr = R * Math.max(v, 0.04);
        const low = labels && (highlight ? highlight.includes(i) : v === min);
        const fill = low || !labels ? "var(--or)" : "var(--ink)";
        const opacity = labels ? (low ? 1 : 0.85) : 0.35 + 0.65 * v;
        const am = a0 + step / 2 - 0.02;
        return (
          <g key={i}>
            <path d={`M${c},${c} L${pt(a0, rr)} A${rr},${rr} 0 0 1 ${pt(a1, rr)} Z`} fill={fill} opacity={opacity} />
            {labels && (
              <text
                x={(c + (R + 30) * Math.cos(am)).toFixed(1)}
                y={(c + (R + 30) * Math.sin(am)).toFixed(1)}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="14"
                fontWeight={low ? 700 : 500}
                fill={low ? "var(--or)" : "var(--ink)"}
              >
                {labels[i]}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
