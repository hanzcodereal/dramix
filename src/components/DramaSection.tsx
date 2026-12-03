"use client";

import { UnifiedMediaCard } from "./UnifiedMediaCard";
import { UnifiedMediaCardSkeleton } from "./UnifiedMediaCardSkeleton";
import { UnifiedErrorDisplay } from "./UnifiedErrorDisplay";
import { ProtectedSection, ProtectedHeading } from "./ProtectedElements";
import { useLanguage } from "@/hooks/useLanguage";
import { getTranslations } from "@/lib/i18n";
import type { Drama } from "@/types/drama";

interface DramaSectionProps {
  title: string;
  dramas?: Drama[];
  isLoading?: boolean;
  error?: boolean;
  onRetry?: () => void;
}

export function DramaSection({ title, dramas, isLoading, error, onRetry }: DramaSectionProps) {
  const { displayLanguage } = useLanguage();
  const t = getTranslations(displayLanguage);

  if (error) {
    return (
      <ProtectedSection>
        <ProtectedHeading level={2} className="font-display font-bold text-xl md:text-2xl text-foreground mb-4">
          {title}
        </ProtectedHeading>
        <UnifiedErrorDisplay 
          title={t.home.loadSectionFailed(title)}
          message={t.home.fetchDramaFailed}
          onRetry={onRetry}
        />
      </ProtectedSection>
    );
  }

  if (isLoading) {
    return (
      <ProtectedSection className="space-y-4">
        <div className="h-7 md:h-8 w-48 bg-white/10 rounded-lg animate-pulse mb-4" />
        
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-3 md:gap-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <UnifiedMediaCardSkeleton key={i} />
          ))}
        </div>
      </ProtectedSection>
    );
  }

  return (
    <ProtectedSection>
      <ProtectedHeading level={2} className="font-display font-bold text-xl md:text-2xl text-foreground mb-4">
        {title}
      </ProtectedHeading>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-3 md:gap-4">
        {dramas?.slice(0, 16).map((drama, index) => {
          const isPopular = drama.corner?.name?.toLowerCase().includes("populer");
          const badgeColor = isPopular ? "#EF8A43" : (drama.corner?.color || "#EF8A43");

          return (
            <UnifiedMediaCard 
              key={drama.bookId || `drama-${index}`} 
              index={index}
              title={drama.bookName}
              cover={drama.coverWap || drama.cover || ""}
              link={`/detail/dramabox/${drama.bookId}`}
              episodes={drama.chapterCount}
              topLeftBadge={drama.corner ? {
                text: drama.corner.name,
                color: badgeColor
              } : null}
              topRightBadge={drama.rankVo ? {
                text: drama.rankVo.hotCode,
                isTransparent: true
              } : null}
            />
          );
        })}
      </div>
    </ProtectedSection>
  );
}

