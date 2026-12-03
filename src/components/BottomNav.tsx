"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, Search, Info } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { getTranslations } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function BottomNav() {
  const pathname = usePathname();
  const { displayLanguage } = useLanguage();
  const t = getTranslations(displayLanguage);

  const items = [
    { href: "/", label: t.nav.home, Icon: House },
    { href: "/search", label: t.nav.search, Icon: Search },
    { href: "/about", label: t.nav.about, Icon: Info },
  ];

  const topLevel = ["/", "/search", "/about", "/history"];
  if (!pathname || !topLevel.includes(pathname)) {
    return null;
  }

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 bg-popover pb-safe"
      aria-label="Navigasi utama"
    >
      <div className="mx-auto flex h-20 max-w-xl items-stretch">
        {items.map(({ href, label, Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className="group flex flex-1 flex-col items-center justify-center gap-1"
            >
              <span
                className={cn(
                  "flex h-8 w-16 items-center justify-center rounded-full transition-colors duration-200",
                  active ? "bg-secondary" : "group-active:bg-foreground/10"
                )}
              >
                <Icon
                  className={cn("h-6 w-6", active ? "text-foreground" : "text-muted-foreground")}
                  strokeWidth={active ? 2 : 1.5}
                />
              </span>
              <span
                className={cn(
                  "text-xs font-medium",
                  active ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
