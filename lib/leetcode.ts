// Pulls your public LeetCode submission calendar (last ~53 weeks) and shapes it into a week grid.
export type Cell = { date: string; count: number } | null;

async function year(username: string, y: number): Promise<Record<string, number>> {
  const res = await fetch("https://leetcode.com/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json", Referer: "https://leetcode.com" },
    body: JSON.stringify({
      query: `query($u:String!,$y:Int){matchedUser(username:$u){userCalendar(year:$y){submissionCalendar}}}`,
      variables: { u: username, y },
    }),
    next: { revalidate: 3600 },
  });
  const json = await res.json();
  const raw = json?.data?.matchedUser?.userCalendar?.submissionCalendar;
  return raw ? JSON.parse(raw) : {};
}

export async function getHeatmap(username: string) {
  const counts = new Map<string, number>();
  if (username) {
    try {
      const now = new Date();
      for (const y of [now.getUTCFullYear() - 1, now.getUTCFullYear()]) {
        const cal = await year(username, y);
        for (const [ts, n] of Object.entries(cal)) {
          const d = new Date(Number(ts) * 1000).toISOString().slice(0, 10);
          counts.set(d, (counts.get(d) ?? 0) + n);
        }
      }
    } catch { /* show an empty grid if LeetCode is unreachable */ }
  }
  const end = new Date(); end.setUTCHours(0, 0, 0, 0);
  const start = new Date(end); start.setUTCDate(start.getUTCDate() - 364);
  start.setUTCDate(start.getUTCDate() - start.getUTCDay()); // back to Sunday
  const weeks: Cell[][] = [];
  const months: { col: number; label: string }[] = [];
  let lastMonth = -1;
  for (let d = new Date(start), col = 0; d <= end; col++) {
    const week: Cell[] = [];
    for (let r = 0; r < 7; r++, d.setUTCDate(d.getUTCDate() + 1)) {
      const iso = d.toISOString().slice(0, 10);
      week.push(d > end ? null : { date: iso, count: counts.get(iso) ?? 0 });
    }
    const m = new Date(week[0]!.date).getUTCMonth();
    if (m !== lastMonth) { months.push({ col, label: new Date(week[0]!.date).toLocaleString("en", { month: "short", timeZone: "UTC" }) }); lastMonth = m; }
    weeks.push(week);
  }
  const total = [...counts.values()].reduce((a, b) => a + b, 0);
  return { weeks, months, total };
}
