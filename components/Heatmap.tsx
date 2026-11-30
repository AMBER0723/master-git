import { getHeatmap } from "@/lib/leetcode";
import type { Portfolio } from "@/lib/types";

const level = (n: number) => (n === 0 ? 0 : n <= 1 ? 1 : n <= 3 ? 2 : n <= 5 ? 3 : 4);
const BADGE_COLORS = ["#4a90d9", "#3fb8a8", "#6cc070", "#e8913a", "#e2b53c"];

export default async function Heatmap({ lc }: { lc: Portfolio["leetcode"] }) {
  const { weeks, months, total } = await getHeatmap(lc.username);
  const firstMonthIsCrowded = months.length > 1 && months[1].col - months[0].col < 2;
  return (
    <div className="heat">
      <div className="heat-scroll">
        <div className="heat-months" style={{ gridTemplateColumns: `repeat(${weeks.length}, 14px)` }}>
          {months.map((m, i) => (
            !(i === 0 && firstMonthIsCrowded) && <span key={m.col} style={{ gridColumn: m.col + 1 }}>{m.label}</span>
          ))}
        </div>
        <div className="heat-grid" style={{ gridTemplateColumns: `repeat(${weeks.length}, 14px)` }}>
          {weeks.map((w, c) => w.map((cell, r) => (
            <i key={`${c}-${r}`} className={cell ? `l${level(cell.count)}` : "l-"} style={{ gridColumn: c + 1, gridRow: r + 1 }}
               title={cell ? `${cell.count} submissions on ${cell.date}` : ""} />
          )))}
        </div>
      </div>
      <div className="badges">
        {lc.badges.map((b, i) => (
          <span key={i} className="hex" style={{ background: BADGE_COLORS[i % 5] }}>{b.label}<sup>{b.sub}</sup></span>
        ))}
        <small>{lc.solved} solved{total ? ` · ${total} submissions this year` : ""}</small>
      </div>
    </div>
  );
}
