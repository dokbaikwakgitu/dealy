interface BreakdownRow {
  label: string;
  value: number;
  barClassName: string;
}

export function BreakdownBars({
  rows,
  total,
}: {
  rows: BreakdownRow[];
  total: number;
}) {
  return (
    <ul className="flex flex-col gap-3">
      {rows.map((row) => {
        const percent = total > 0 ? Math.round((row.value / total) * 100) : 0;

        return (
          <li key={row.label} className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] font-semibold text-on-surface">
                {row.label}
              </span>
              <span className="font-mono text-xs tabular-nums text-on-surface-variant">
                {row.value} · {percent}%
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-surface-container">
              <div
                className={`h-full rounded-full ${row.barClassName}`}
                style={{ width: `${percent}%` }}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
