"use client";

import { useEffect, useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { id as idLocale, enUS } from "date-fns/locale";
import { History, Trash2, X } from "lucide-react";
import { useHistoryStore } from "@/hooks/useHistory";
import { usePlatform } from "@/hooks/usePlatform";
import { useLanguage } from "@/hooks/useLanguage";
import { getTranslations } from "@/lib/i18n";
import { optimizeThumb } from "@/lib/image-utils";
import { SafeRouteTrigger, ProtectedCover } from "@/components/ProtectedElements";

export default function HistoryPage() {
  const [mounted, setMounted] = useState(false);
  const { items, remove, clear } = useHistoryStore();
  const { getPlatformInfo } = usePlatform();
  const { displayLanguage } = useLanguage();
  const t = getTranslations(displayLanguage);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <main className="min-h-screen pt-16 pb-28" />;
  }

  return (
    <main className="min-h-screen pt-16 pb-28">
      <div className="container mx-auto max-w-3xl px-4 pt-2">
        {items.length === 0 ? (
          <div className="flex flex-col items-center py-24 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
              <History className="h-7 w-7 text-muted-foreground" strokeWidth={1.5} />
            </div>
            <p className="mt-5 text-lg font-medium">{t.history.empty}</p>
            <p className="mt-1 text-sm text-muted-foreground">{t.history.emptyHint}</p>
          </div>
        ) : (
          <>
            <div className="mb-3 flex justify-end">
              <button
                onClick={clear}
                className="inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium text-muted-foreground state-layer"
              >
                <Trash2 className="h-4 w-4" strokeWidth={1.75} />
                {t.history.clear}
              </button>
            </div>
            <ul className="flex flex-col gap-2">
              {items.map((item) => {
                const platform = getPlatformInfo(item.platform as never);
                return (
                  <li key={item.key} className="relative">
                    <SafeRouteTrigger
                      to={`/detail/${item.platform}/${item.id}`}
                      className="flex items-center gap-4 rounded-2xl bg-card p-3 pr-14 text-left state-layer cursor-pointer"
                    >
                      <ProtectedCover
                        src={optimizeThumb(item.cover)}
                        className="h-24 w-16 flex-shrink-0 rounded-xl"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-2 font-medium">{item.title}</p>
                        <p className="mt-1 text-sm text-muted-foreground">{platform.name}</p>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {t.history.watchedAt}{" "}
                          {formatDistanceToNow(item.watchedAt, {
                            addSuffix: true,
                            locale: displayLanguage === "id" ? idLocale : enUS,
                          })}
                        </p>
                      </div>
                    </SafeRouteTrigger>
                    <button
                      onClick={() => remove(item.key)}
                      aria-label={t.history.remove}
                      className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground state-layer"
                    >
                      <X className="h-5 w-5" strokeWidth={1.75} />
                    </button>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </div>
    </main>
  );
}
