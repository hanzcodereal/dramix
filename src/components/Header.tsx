"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft, History } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { getTranslations } from "@/lib/i18n";
import { LogoMark } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { displayLanguage } = useLanguage();
  const t = getTranslations(displayLanguage);

  if (pathname?.startsWith("/watch")) {
    return null;
  }

  const isHome = pathname === "/";
  const isDetail = pathname?.startsWith("/detail");
  const titles: Record<string, string> = {
    "/search": t.nav.search,
    "/about": t.nav.about,
    "/history": t.history.title,
  };
  const pageTitle = pathname ? titles[pathname] : undefined;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background">
      <div className="mx-auto flex h-16 max-w-screen-xl items-center gap-3 px-4">
        {isHome || isDetail ? (
          <>
            {isDetail && (
              <button
                onClick={() => router.back()}
                className="-ml-2 flex h-10 w-10 items-center justify-center rounded-full state-layer"
                aria-label={t.nav.home}
              >
                <ArrowLeft className="h-5 w-5" strokeWidth={1.75} />
              </button>
            )}
            <Link href="/" className="flex min-w-0 items-center gap-2.5">
              <LogoMark size={32} />
              <span className="text-xl font-semibold">Dramix</span>
            </Link>
          </>
        ) : (
          <>
            {pathname === "/history" && (
              <button
                onClick={() => router.back()}
                className="-ml-2 flex h-10 w-10 items-center justify-center rounded-full state-layer"
                aria-label={t.nav.home}
              >
                <ArrowLeft className="h-5 w-5" strokeWidth={1.75} />
              </button>
            )}
            <h1 className="text-[22px] font-medium leading-none">{pageTitle}</h1>
          </>
        )}

        {isHome && (
          <Link
            href="/history"
            className="-mr-2 ml-auto flex h-10 w-10 items-center justify-center rounded-full state-layer"
            aria-label={t.nav.history}
          >
            <History className="h-5 w-5" strokeWidth={1.75} />
          </Link>
        )}
      </div>
    </header>
  );
}
