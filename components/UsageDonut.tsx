/** 用途別レビュー件数のドーナツグラフ（凡例に件数と割合を併記） */

// カテゴリの並び順で固定の色を割り当てる（並べ替えても色は変わらない）
const SLOT_COLORS = ["#257de0", "#f47230", "#00b894", "#f2a600", "#ee7fac", "#008a17", "#6a4ce2"];

export type DonutDatum = { key: string; label: string; value: number };

export function UsageDonut({ data, title }: { data: DonutDatum[]; title: string }) {
  const total = data.reduce((a, d) => a + d.value, 0);
  const R = 52;
  const C = 2 * Math.PI * R;
  // 各区間の開始位置（累積）を先に計算しておく
  const starts = data.map((_, i) => data.slice(0, i).reduce((a, d) => a + (d.value / total) * C, 0));

  return (
    <figure className="flex flex-col items-center gap-5 rounded-2xl border border-line bg-white p-5 sm:flex-row sm:items-center sm:gap-8">
      <svg viewBox="0 0 140 140" className="size-36 shrink-0 sm:size-40" role="img" aria-label={`${title}：${data.map((d) => `${d.label} ${d.value}件`).join("、")}`}>
        <g transform="rotate(-90 70 70)">
          {data.map((d, i) => {
            const len = (d.value / total) * C;
            return (
              <circle
                key={d.key}
                cx="70"
                cy="70"
                r={R}
                fill="none"
                stroke={SLOT_COLORS[i % SLOT_COLORS.length]}
                strokeWidth="22"
                strokeDasharray={`${Math.max(len - 1.5, 0)} ${C}`}
                strokeDashoffset={-starts[i]}
              >
                <title>{`${d.label}：${d.value}件（${Math.round((d.value / total) * 100)}%）`}</title>
              </circle>
            );
          })}
        </g>
        <text x="70" y="66" textAnchor="middle" className="fill-ink text-[22px] font-bold">
          {total}
        </text>
        <text x="70" y="86" textAnchor="middle" className="fill-ink-soft text-[10px]">
          件
        </text>
      </svg>

      <figcaption className="w-full">
        <p className="mb-2 text-xs font-bold tracking-wider text-wood">{title}</p>
        <ul className="grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
          {data.map((d, i) => (
            <li key={d.key} className="flex items-center gap-2">
              <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full" style={{ background: SLOT_COLORS[i % SLOT_COLORS.length] }} />
              <span className="flex-1 text-ink">{d.label}</span>
              <span className="tabular-nums text-ink-soft">
                {d.value}件（{Math.round((d.value / total) * 100)}%）
              </span>
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  );
}
