"use client";

import { useShortMaxRekomendasi } from "@/hooks/useShortMax";
import { useLanguage } from "@/hooks/useLanguage";
import { getTranslations } from "@/lib/i18n";
import { UnifiedMediaCard } from "./UnifiedMediaCard";
import { UnifiedMediaCardSkeleton } from "./UnifiedMediaCardSkeleton";
import { UnifiedErrorDisplay } from "./UnifiedErrorDisplay";
import { InfiniteShortMaxSection } from "./InfiniteShortMaxSection";
import { ProtectedSection, ProtectedHeading } from "./ProtectedElements";

export function ShortMaxHome() {
  const { displayLanguage } = useLanguage();
  const t = getTranslations(displayLanguage);
  const {
    data: rekomendasiData,
    isLoading: loadingRekomendasi,
    error: errorRekomendasi,
    refetch: refetchRekomendasi,
  } = useShortMaxRekomendasi();

  return (
    <div className="space-y-10 animate-fade-in pb-12">
      <ProtectedSection>
        {errorRekomendasi || (!loadingRekomendasi && (!rekomendasiData?.data || rekomendasiData.data.length === 0)) ? (
          <>
            <ProtectedHeading level={2} className="font-display font-bold text-xl md:text-2xl text-foreground mb-4">
              {t.home.recommended}
            </ProtectedHeading>
            <UnifiedErrorDisplay
              title={t.home.loadRecommendedFailed}
              message={t.home.fetchDramaFailed}
              onRetry={() => refetchRekomendasi()}
            />
          </>
        ) : loadingRekomendasi ? (
          <>
            <div className="h-7 md:h-8 w-48 bg-white/10 rounded-lg animate-pulse mb-4" />
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-3 md:gap-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <UnifiedMediaCardSkeleton key={i} index={i} />
              ))}
            </div>
          </>
        ) : (
          <>
            <ProtectedHeading level={2} className="font-display font-bold text-xl md:text-2xl text-foreground mb-4">
              {t.home.recommended}
            </ProtectedHeading>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-3 md:gap-4">
              {rekomendasiData!.data.map((drama, index) => (
                <UnifiedMediaCard
                  key={`rekomendasi-${drama.shortPlayId}-${index}`}
                  index={index}
                  title={drama.title}
                  cover={drama.cover}
                  link={`/detail/shortmax/${drama.shortPlayId}`}
                  episodes={drama.totalEpisodes}
                  topLeftBadge={drama.label ? {
                    text: drama.label,
                    color: drama.label === "Hot" ? "#EF8A43" : "#CFD4DD"
                  } : null}
                />
              ))}
            </div>
          </>
        )}
      </ProtectedSection>

      <InfiniteShortMaxSection title={t.home.more} />
    </div>
  );
}
