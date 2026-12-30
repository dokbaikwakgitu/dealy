import { Icon, type IconName } from "@/components/Icon";

interface KpiBadge {
  label: string;
  className: string;
}

interface KpiCardProps {
  label: string;
  value: number;
  icon: IconName;
  iconClassName: string;
  hint?: string;
  badge?: KpiBadge;
}

export function KpiCard({
  label,
  value,
  icon,
  iconClassName,
  hint,
  badge,
}: KpiCardProps) {
  return (
    <article className="flex h-full flex-col justify-between gap-3 rounded-card border border-outline-variant bg-surface-lowest p-5 shadow-card">
      <header className="flex items-center justify-between gap-2">
        <h2 className="text-[13px] font-semibold text-on-surface-variant">
          {label}
        </h2>
        <Icon name={icon} className={`h-5 w-5 ${iconClassName}`} />
      </header>

      <div className="flex items-end justify-between gap-2">
        <p className="font-display text-4xl font-bold leading-none tracking-tight tabular-nums text-on-surface">
          {value}
        </p>

        {badge ? (
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${badge.className}`}
          >
            {badge.label}
          </span>
        ) : hint ? (
          <p className="text-right text-xs tabular-nums text-on-surface-variant">
            {hint}
          </p>
        ) : null}
      </div>
    </article>
  );
}
