
"use client";

import { useFreeReelsHome, useFreeReelsAnime, FreeReelsModule, FreeReelsItem } from "@/hooks/useFreeReels";
import { useLanguage } from "@/hooks/useLanguage";
import { getTranslations } from "@/lib/i18n";
import { UnifiedMediaCard } from "./UnifiedMediaCard";
import { UnifiedMediaCardSkeleton } from "./UnifiedMediaCardSkeleton";
import { UnifiedErrorDisplay } from "./UnifiedErrorDisplay";
import { InfiniteFreeReelsSection } from "./InfiniteFreeReelsSection";
import { ProtectedSection, ProtectedHeading } from "./ProtectedElements";

function getModuleItems(module: FreeReelsModule): FreeReelsItem[] {
  if (module.type === "recommend" && module.items && module.items.length > 0) {
    const firstItem = module.items[0];
    if (firstItem.module_card && firstItem.module_card.items) {
      return firstItem.module_card.items as FreeReelsItem[];
    }
  }
  return module.items || [];
}

function SectionLoader({ count = 6, titleWidth = "w-48" }: { count?: number, titleWidth?: string }) {
  return (
    <ProtectedSection className="space-y-4">
      <div className={`h-7 md:h-8 ${titleWidth} bg-white/10 rounded-lg animate-pulse`} />
      
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-3 md:gap-4">
        {Array.from({ length: count }).map((_, i) => (
          <UnifiedMediaCardSkeleton key={i} />
        ))}
      </div>
    </ProtectedSection>
  );
}

function cleanTitle(title: string): string {
  return title.replace(/([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF])/g, '').trim();
}

export function FreeReelsHome() {
  const { displayLanguage } = useLanguage();
  const t = getTranslations(displayLanguage);


  const { 
    data: homeData, 
    isLoading: loadingHome, 
    error: errorHome, 
    refetch: refetchHome 
  } = useFreeReelsHome();

  const { 
    data: animeData, 
    isLoading: loadingAnime, 
    error: errorAnime, 
    refetch: refetchAnime 
  } = useFreeReelsAnime();

  if (errorHome && errorAnime) {
    return (
      <UnifiedErrorDisplay 
        onRetry={() => {
          if (errorHome) refetchHome();
          if (errorAnime) refetchAnime();
        }} 
      />
    );
  }

  return (
    <div className="space-y-8 pb-20">
      
      {loadingHome ? (
        <SectionLoader count={6} titleWidth="w-40" />
      ) : (
        homeData?.data?.items
          ?.filter(module => module.type !== 'coming_soon')
          .map((module, mIdx) => {
           const items = getModuleItems(module);
           if (!items || items.length === 0) return null;
           
           const validItems = items.filter(item => item.title && item.cover);
           if (validItems.length === 0) return null;

           const title = (module.module_name ? cleanTitle(module.module_name) : "") || t.home.recommendedForYou;

           return (
            <ProtectedSection key={`home-module-${mIdx}`} className="space-y-4">
              <div className="flex items-center justify-between">
                <ProtectedHeading level={2} className="font-display font-bold text-xl md:text-2xl text-foreground">
                  {title}
                </ProtectedHeading>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-3 md:gap-4">
                {validItems.map((item, idx) => (
                  <UnifiedMediaCard
                    key={`${item.key}-home-${mIdx}-${idx}`}
                    title={item.title}
                    cover={item.cover}
                    link={`/detail/freereels/${item.key}`}
                    episodes={item.episode_count || 0}
                    topRightBadge={item.follow_count ? { text: `${(item.follow_count / 1000).toFixed(1)}k`, isTransparent: true } : null}
                  />
                ))}
              </div>
            </ProtectedSection>
           );
        })
      )}

      {loadingAnime ? (
        <SectionLoader count={6} titleWidth="w-40" />
      ) : (
        animeData?.data?.items && animeData.data.items.length > 0 && (
          <ProtectedSection className="space-y-4">
            <div className="flex items-center justify-between">
              <ProtectedHeading level={2} className="font-display font-bold text-xl md:text-2xl text-foreground">
                Anime
              </ProtectedHeading>
            </div>
            
            <div className="space-y-8">
              {animeData.data.items.map((module, mIdx) => {
                const items = getModuleItems(module);
                if (!items || items.length === 0) return null;

                const validItems = items.filter(item => item.title && item.cover);
                if (validItems.length === 0) return null;

                return (
                  <div key={`anime-module-${mIdx}`} className="space-y-4">
                    {module.module_name && cleanTitle(module.module_name) !== "" && (
                      <ProtectedHeading level={3} className="font-display font-semibold text-lg text-foreground/90">
                        {cleanTitle(module.module_name)}
                      </ProtectedHeading>
                    )}

                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-3 md:gap-4">
                      {validItems.map((item, idx) => (
                        <UnifiedMediaCard
                          key={`${item.key}-anime-${mIdx}-${idx}`}
                          title={item.title}
                          cover={item.cover}
                          link={`/detail/freereels/${item.key}`}
                          episodes={item.episode_count || 0}
                          topRightBadge={item.follow_count ? { text: `${(item.follow_count / 1000).toFixed(1)}k`, isTransparent: true } : null}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </ProtectedSection>
        )
      )}

      <InfiniteFreeReelsSection title={t.home.more} />

    </div>
  );
}
