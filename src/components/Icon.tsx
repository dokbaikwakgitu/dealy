import type { SVGProps } from "react";

export type IconName =
  | "dashboard"
  | "forum"
  | "devices"
  | "copy"
  | "badge"
  | "terminal"
  | "inbox"
  | "ticket"
  | "alert"
  | "check"
  | "plus"
  | "clock"
  | "x";

// Flow: Map icon names to stroke path data -> server components render crisp inline SVGs without an icon font.
const ICON_PATHS: Record<IconName, string[]> = {
  dashboard: [
    "M4 4h7v7H4z",
    "M13 4h7v7h-7z",
    "M4 13h7v7H4z",
    "M13 13h7v7h-7z",
  ],
  forum: ["M21 15a2 2 0 0 1-2 2H8l-4 4V5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2z"],
  devices: ["M3 5h18v11H3z", "M8 20h8", "M12 16v4"],
  copy: [
    "M9 9h11v11H9z",
    "M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1",
  ],
  badge: [
    "M3 5h18v14H3z",
    "M8 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
    "M5 16c.6-1.2 1.8-2 3-2s2.4.8 3 2",
    "M15 9h4",
    "M15 13h4",
  ],
  terminal: ["M4 17l6-6-6-6", "M12 19h8"],
  inbox: [
    "M22 12h-6l-2 3h-4l-2-3H2",
    "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
  ],
  ticket: [
    "M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3a2 2 0 0 0 0-4z",
    "M13 5v2",
    "M13 11v2",
    "M13 17v2",
  ],
  alert: [
    "M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z",
    "M12 9v4",
    "M12 17h.01",
  ],
  check: ["M22 11.08V12a10 10 0 1 1-5.93-9.14", "M22 4 12 14.01l-3-3"],
  plus: ["M12 5v14", "M5 12h14"],
  clock: ["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z", "M12 6v6l4 2"],
  x: ["M18 6 6 18", "M6 6l12 12"],
};

interface IconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  name: IconName;
}

export function Icon({ name, className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {ICON_PATHS[name].map((path) => (
        <path key={path} d={path} />
      ))}
    </svg>
  );
}
