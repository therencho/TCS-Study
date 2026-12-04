"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export const NAV = [
  { href: "/", label: "Practice", icon: "M4 6h16M4 12h10M4 18h7" },
  { href: "/materials", label: "Materials", icon: "M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h7" },
  { href: "/practice/mistakes", label: "Mistakes", icon: "M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4" },
  { href: "/data", label: "Your data", icon: "M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" },
] as const;

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" || (pathname.startsWith("/practice/") && pathname !== "/practice/mistakes") : pathname === href;

/** Top navigation from tablet width up. */
export function TopNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className="hidden items-center gap-1 text-sm md:flex">
      {NAV.map((n) => (
        <Link
          key={n.href}
          href={n.href}
          aria-current={isActive(pathname, n.href) ? "page" : undefined}
          className={`rounded-full px-3 py-1.5 transition ${
            isActive(pathname, n.href) ? "bg-accent-soft font-medium text-accent" : "text-muted hover:text-ink"
          }`}
        >
          {n.label}
        </Link>
      ))}
    </nav>
  );
}

/** Bottom tab bar on phones. Hidden during a practice session, where the Check button lives at the bottom. */
export function BottomNav() {
  const pathname = usePathname();
  const inSession = pathname.startsWith("/practice/");
  if (inSession) return null;
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-paper/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
    >
      <ul className="mx-auto grid max-w-xl grid-cols-4">
        {NAV.map((n) => {
          const on = isActive(pathname, n.href);
          return (
            <li key={n.href}>
              <Link
                href={n.href}
                aria-current={on ? "page" : undefined}
                className={`flex flex-col items-center gap-0.5 py-2 text-[0.7rem] ${on ? "text-accent" : "text-muted"}`}
              >
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth={on ? 2 : 1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d={n.icon} />
                </svg>
                {n.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Pages under the bottom bar need room so their last lines aren't covered. */
export function BottomNavSpacer() {
  const pathname = usePathname();
  if (pathname.startsWith("/practice/")) return null;
  return <div aria-hidden className="h-20 md:hidden" />;
}
