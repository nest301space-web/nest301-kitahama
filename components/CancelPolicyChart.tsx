import { PRICING } from "@/lib/site";

/** タイムライン上の時点（予約成立 → 各期限 → 利用開始時間） */
const POINTS: { top?: string; day?: string; label?: string }[] = [
  { label: "予約成立" },
  { top: "利用開始時間の", day: "15日前" },
  { top: "利用開始時間の", day: "8日前" },
  { top: "利用開始時間の", day: "3日前" },
  { top: "利用開始時間の", day: "2日前" },
  { top: "利用開始時間の", day: "1日前" },
  { label: "利用開始時間" },
];

const RED = "text-[#d0453a]";

function FeeText({ fee }: { fee: number }) {
  return fee === 0 ? <span className="font-bold text-ink">無料</span> : <span className={`font-bold ${RED}`}>利用料金の{fee}%</span>;
}

/** キャンセルポリシーのタイムライン */
export function CancelPolicyChart() {
  const fees = PRICING.cancellation.map((c) => c.fee);
  const n = fees.length; // 区間の数
  const pos = (i: number) => `${(i / n) * 100}%`;

  return (
    <figure>
      {/* PC・タブレット：横のタイムライン */}
      <div className="hidden px-12 sm:block" aria-hidden="true">
        <div className="relative h-28 text-sm">
          {fees.map((f, i) => (
            <div
              key={i}
              className="absolute top-0 flex h-[3.25rem] items-center justify-center border-l border-line"
              style={{ left: pos(i), width: `${100 / n}%` }}
            >
              <FeeText fee={f} />
            </div>
          ))}
          <div className="absolute top-0 h-[3.25rem] border-l border-line" style={{ left: "100%" }} />

          <div className="absolute top-[3.75rem] right-0 left-0 h-0.5 bg-moss/70" />

          {POINTS.map((p, i) => {
            const filled = i === 0 || i === POINTS.length - 1;
            return (
              <div key={i} className="absolute top-[3.75rem] flex -translate-x-1/2 flex-col items-center" style={{ left: pos(i) }}>
                <span className={`size-4 -translate-y-1/2 rounded-full border-2 border-moss ${filled ? "bg-moss" : "bg-white"}`} />
                <span className="text-center text-[0.8rem] leading-snug whitespace-nowrap text-ink">
                  {p.label ?? (
                    <>
                      {p.top}
                      <br />
                      <span className={RED}>{p.day}</span>
                    </>
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* スマホ：縦のタイムライン */}
      <ol className="sm:hidden" aria-label="キャンセル料のタイムライン">
        {POINTS.map((p, i) => {
          const filled = i === 0 || i === POINTS.length - 1;
          const last = i === POINTS.length - 1;
          return (
            <li key={i} className="relative pl-7">
              {!last && <span className="absolute top-2 bottom-0 left-[7px] w-0.5 bg-moss/70" />}
              <span className={`absolute top-0.5 left-0 size-4 rounded-full border-2 border-moss ${filled ? "bg-moss" : "bg-white"}`} />
              <p className="text-sm leading-snug">
                {p.label ?? (
                  <>
                    {p.top}
                    <span className={RED}>{p.day}</span>
                  </>
                )}
              </p>
              {!last && (
                <p className="py-3 text-sm">
                  <FeeText fee={fees[i]} />
                </p>
              )}
            </li>
          );
        })}
      </ol>

      <figcaption className="mt-3 text-xs text-ink-soft">{PRICING.cancellationNote}。キャンセル料は利用料金に対する割合です。</figcaption>

      <p className="sr-only">
        {PRICING.cancellation.map((c) => `${c.detail}は${c.fee === 0 ? "無料" : `利用料金の${c.fee}%`}`).join("、")}。
      </p>
    </figure>
  );
}
