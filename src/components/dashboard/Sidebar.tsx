import Link from "next/link";

import { Icon, type IconName } from "@/components/Icon";

interface NavItem {
  label: string;
  icon: IconName;
  href?: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Overview", icon: "dashboard", href: "/" },
  { label: "Message Queue", icon: "forum", href: "/messages" },
  { label: "Asset Table", icon: "devices" },
  { label: "Duplication Log", icon: "copy" },
  { label: "Staff Directory", icon: "badge", href: "/staff" },
];

const ITEM_BASE =
  "flex items-center gap-3 rounded-control px-3 py-2 text-[13px] font-semibold transition-colors duration-150 ease-out";
const ITEM_ACTIVE = "bg-primary-container text-on-primary-container";
const ITEM_IDLE =
  "text-on-surface-variant hover:bg-surface-low hover:text-on-surface";

interface SidebarProps {
  activeHref?: string;
}

export function Sidebar({ activeHref = "/" }: SidebarProps) {
  return (
    <aside className="flex w-full shrink-0 flex-col justify-between gap-6 border-b border-outline-variant bg-surface-lowest p-5 lg:min-h-screen lg:w-64 lg:border-b-0 lg:border-r">
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-primary text-on-primary">
            <Icon name="terminal" className="h-5 w-5" />
          </div>
          <div>
            <p className="font-display text-lg font-semibold leading-6 tracking-tight text-on-surface">
              Dealy
            </p>
            <p className="text-xs text-on-surface-variant">Helpdesk Ops</p>
          </div>
        </div>

        <nav aria-label="Primary navigation" className="flex flex-col gap-1">
          {NAV_ITEMS.map((item) => {
            if (!item.href) {
              return (
                <span
                  key={item.label}
                  aria-disabled="true"
                  title="Coming soon"
                  className={`${ITEM_BASE} cursor-not-allowed text-on-surface-variant/60`}
                >
                  <Icon name={item.icon} className="h-[18px] w-[18px]" />
                  <span>{item.label}</span>
                </span>
              );
            }

            const isActive = item.href === activeHref;

            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`${ITEM_BASE} ${isActive ? ITEM_ACTIVE : ITEM_IDLE}`}
              >
                <Icon name={item.icon} className="h-[18px] w-[18px]" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="hidden items-center gap-3 border-t border-outline-variant pt-4 lg:flex">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary-container text-[13px] font-semibold text-on-secondary-container">
          IT
        </div>
        <div className="min-w-0">
          <p className="truncate text-[13px] font-semibold text-on-surface">
            IT Operations
          </p>
          <p className="truncate font-mono text-xs text-on-surface-variant">
            Campus Helpdesk
          </p>
        </div>
      </div>
    </aside>
  );
}
