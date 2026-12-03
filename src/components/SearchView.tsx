"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, X } from "lucide-react";
import { useSearchDramas } from "@/hooks/useDramas";
import { useReelShortSearch } from "@/hooks/useReelShort";
import { useNetShortSearch } from "@/hooks/useNetShort";
import { useShortMaxSearch } from "@/hooks/useShortMax";
import { useMeloloSearch } from "@/hooks/useMelolo";
import { useFreeReelsSearch } from "@/hooks/useFreeReels";
import { useDramaNovaSearch } from "@/hooks/useDramaNova";
import { useGoodShortSearch } from "@/hooks/useGoodShort";
import { usePineDramaSearch } from "@/hooks/usePineDrama";
import { useFlickReelsSearch } from "@/hooks/useFlickReels";
import { usePlatform } from "@/hooks/usePlatform";
import { useLanguage } from "@/hooks/useLanguage";
import { getTranslations } from "@/lib/i18n";
import { useDebounce } from "@/hooks/useDebounce";
import { PlatformChips } from "./PlatformChips";
import { optimizeThumb } from "@/lib/image-utils";
import {
  SafeRouteTrigger,
  ProtectedCover,
  ProtectedHeading,
  DecoyShield,
} from "./ProtectedElements";

export function SearchView() {
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedQuery = useDebounce(searchQuery, 300);
  const normalizedQuery = debouncedQuery.trim().replace(/\s+/g, " ");

  const { isPineDrama, isDramaBox, isReelShort, isShortMax, isNetShort, isMelolo, isFreeReels, isDramaNova, isGoodShort, isFlickReels, platformInfo, platforms, setPlatform } = usePlatform();
  const { displayLanguage } = useLanguage();
  const t = getTranslations(displayLanguage);

  const { data: dramaBoxResults, isLoading: isSearchingDramaBox, isError: isErrorDramaBox } = useSearchDramas(
    isDramaBox ? normalizedQuery : ""
  );
  const { data: reelShortResults, isLoading: isSearchingReelShort, isError: isErrorReelShort } = useReelShortSearch(
    isReelShort ? normalizedQuery : ""
  );
  const { data: netShortResults, isLoading: isSearchingNetShort, isError: isErrorNetShort } = useNetShortSearch(
    isNetShort ? normalizedQuery : ""
  );
  const { data: shortMaxResults, isLoading: isSearchingShortMax, isError: isErrorShortMax } = useShortMaxSearch(
    isShortMax ? normalizedQuery : ""
  );
  const { data: meloloResults, isLoading: isSearchingMelolo, isError: isErrorMelolo } = useMeloloSearch(
    isMelolo ? normalizedQuery : ""
  );

  const { data: freeReelsResults, isLoading: isSearchingFreeReels, isError: isErrorFreeReels } = useFreeReelsSearch(
    isFreeReels ? normalizedQuery : ""
  );

  const { data: dramaNovaResults, isLoading: isSearchingDramaNova, isError: isErrorDramaNova } = useDramaNovaSearch(
    isDramaNova ? normalizedQuery : ""
  );

  const { data: goodShortResults, isLoading: isSearchingGoodShort, isError: isErrorGoodShort } = useGoodShortSearch(
    isGoodShort ? normalizedQuery : ""
  );

  const { data: pineDramaResults, isLoading: isSearchingPineDrama, isError: isErrorPineDrama } = usePineDramaSearch(
    isPineDrama ? normalizedQuery : ""
  );

  const { data: flickReelsResults, isLoading: isSearchingFlickReels, isError: isErrorFlickReels } = useFlickReelsSearch(
    isFlickReels ? normalizedQuery : ""
  );

  const isSearching = isPineDrama
    ? isSearchingPineDrama
    : isDramaBox 
      ? isSearchingDramaBox 
      : isReelShort 
        ? isSearchingReelShort 
        : isShortMax
          ? isSearchingShortMax
          : isNetShort 
            ? isSearchingNetShort
              : isMelolo
                ? isSearchingMelolo
                : isFreeReels
                  ? isSearchingFreeReels
                  : isDramaNova
                    ? isSearchingDramaNova
                    : isGoodShort
                      ? isSearchingGoodShort
                      : isSearchingFlickReels;

  const isSearchError = isPineDrama
    ? isErrorPineDrama
    : isDramaBox
      ? isErrorDramaBox
      : isReelShort
        ? isErrorReelShort
        : isShortMax
          ? isErrorShortMax
          : isNetShort
            ? isErrorNetShort
            : isMelolo
              ? isErrorMelolo
              : isFreeReels
                ? isErrorFreeReels
                : isDramaNova
                  ? isErrorDramaNova
                  : isGoodShort
                    ? isErrorGoodShort
                    : isErrorFlickReels;

  const searchResults = isPineDrama
    ? pineDramaResults
    : isDramaBox 
      ? dramaBoxResults 
      : isReelShort 
        ? reelShortResults?.data 
        : isShortMax
          ? shortMaxResults?.data
          : isNetShort
            ? netShortResults?.data
            : isMelolo
              ? (
                  meloloResults?.data?.books ||
                  meloloResults?.data?.search_data?.flatMap((item: any) => item.books || []) ||
                  []
                ).filter((book: any) => book.thumb_url && book.thumb_url !== "")
              : isFreeReels
                ? freeReelsResults
                : isDramaNova
                  ? dramaNovaResults
                   : isGoodShort
                    ? goodShortResults
                    : isFlickReels
                      ? flickReelsResults?.data
                      : [];

  const handleSearchClose = () => {};

  return (
    <div className="flex flex-col gap-4">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t.header.searchPlaceholder(platformInfo.name)}
          className="search-input pl-12 pr-12"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery("")}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full hover:bg-muted transition-colors"
            aria-label="Hapus"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>
      <PlatformChips />
      <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden">
                {isSearching && normalizedQuery && (
                  <div className="flex items-center justify-center py-12">
                    <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                  </div>
                )}

                {isDramaBox && searchResults && searchResults.length > 0 && (
                  <div className="grid gap-3">
                    {searchResults.map((drama: any, index: number) => (
                      <SafeRouteTrigger
                        key={drama.bookId}
                        to={`/detail/dramabox/${drama.bookId}`}
                        onClick={handleSearchClose}
                        className="relative flex gap-4 p-4 rounded-2xl bg-card hover:bg-muted transition-[color,background-color,border-color,opacity,transform] text-left animate-fade-up overflow-hidden"
                        style={{ animationDelay: `${index * 50}ms` }}
                      >
                        <ProtectedCover
                          src={optimizeThumb(drama.cover)}
                          className="w-16 h-24 rounded-xl flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <ProtectedHeading level={3} className="font-display font-semibold text-foreground truncate">{drama.bookName}</ProtectedHeading>
                          {drama.protagonist && (
                            <p className="text-sm text-muted-foreground mt-1 truncate">{drama.protagonist}</p>
                          )}
                          <p className="text-sm text-muted-foreground line-clamp-2 mt-2">
                            {drama.introduction}
                          </p>
                          {drama.tagNames && (
                            <div className="flex flex-wrap gap-1.5 mt-2">
                              {drama.tagNames.slice(0, 3).map((tag: string) => (
                                <span key={tag} className="tag-pill text-[10px]">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        <DecoyShield seed={drama.bookName} />
                      </SafeRouteTrigger>
                    ))}
                  </div>
                )}

                {isReelShort && searchResults && searchResults.length > 0 && (
                  <div className="grid gap-3">
                    {searchResults.map((book: any, index: number) => (
                      <SafeRouteTrigger
                        key={book.book_id}
                        to={`/detail/reelshort/${book.book_id}`}
                        onClick={handleSearchClose}
                        className="relative flex gap-4 p-4 rounded-2xl bg-card hover:bg-muted transition-[color,background-color,border-color,opacity,transform] text-left animate-fade-up overflow-hidden"
                        style={{ animationDelay: `${index * 50}ms` }}
                      >
                        <ProtectedCover
                          src={optimizeThumb(book.book_pic)}
                          className="w-16 h-24 rounded-xl flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <ProtectedHeading level={3} className="font-display font-semibold text-foreground truncate">{book.book_title}</ProtectedHeading>
                          <p className="text-sm text-muted-foreground line-clamp-2 mt-2">
                            {book.special_desc}
                          </p>
                          {book.theme && (
                            <div className="flex flex-wrap gap-1.5 mt-2">
                              {book.theme.slice(0, 3).map((tag: string, idx: number) => (
                                <span key={idx} className="tag-pill text-[10px]">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                          {book.book_mark?.text && (
                            <span
                              className="inline-block mt-2 px-2 py-0.5 rounded text-[10px] font-bold"
                              style={{
                                backgroundColor: book.book_mark.color || "#EF8A43",
                                color: book.book_mark.text_color || "#FFFFFF",
                              }}
                            >
                              {book.book_mark.text}
                            </span>
                          )}
                        </div>
                        <DecoyShield seed={book.book_title} />
                      </SafeRouteTrigger>
                    ))}
                  </div>
                )}

                {isNetShort && searchResults && searchResults.length > 0 && (
                  <div className="grid gap-3">
                    {searchResults.map((drama: any, index: number) => (
                      <SafeRouteTrigger
                        key={drama.shortPlayId}
                        to={`/detail/netshort/${drama.shortPlayId}`}
                        onClick={handleSearchClose}
                        className="relative flex gap-4 p-4 rounded-2xl bg-card hover:bg-muted transition-[color,background-color,border-color,opacity,transform] text-left animate-fade-up overflow-hidden"
                        style={{ animationDelay: `${index * 50}ms` }}
                      >
                        <ProtectedCover
                          src={optimizeThumb(drama.cover)}
                          className="w-16 h-24 rounded-xl flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <ProtectedHeading level={3} className="font-display font-semibold text-foreground truncate">{drama.title}</ProtectedHeading>
                          {drama.description && (
                            <p className="text-sm text-muted-foreground line-clamp-2 mt-2">
                              {drama.description}
                            </p>
                          )}
                          {drama.labels && drama.labels.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 mt-2">
                              {drama.labels.slice(0, 3).map((tag: string, idx: number) => (
                                <span key={idx} className="tag-pill text-[10px]">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                          {drama.heatScore && (
                            <span className="inline-block mt-2 text-[10px] text-muted-foreground">
                              {drama.heatScore}
                            </span>
                          )}
                        </div>
                        <DecoyShield seed={drama.title} />
                      </SafeRouteTrigger>
                    ))}
                  </div>
                )}

                {isShortMax && searchResults && searchResults.length > 0 && (
                  <div className="grid gap-3">
                    {searchResults.map((drama: any, index: number) => (
                      <SafeRouteTrigger
                        key={`${drama.shortPlayId}-${index}`}
                        to={`/detail/shortmax/${drama.shortPlayId}`}
                        onClick={handleSearchClose}
                        className="relative flex gap-4 p-4 rounded-2xl bg-card hover:bg-muted transition-[color,background-color,border-color,opacity,transform] text-left animate-fade-up overflow-hidden"
                        style={{ animationDelay: `${index * 50}ms` }}
                      >
                        <ProtectedCover
                          src={optimizeThumb(drama.cover)}
                          className="w-16 h-24 rounded-xl flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <ProtectedHeading level={3} className="font-display font-semibold text-foreground truncate">{drama.title}</ProtectedHeading>
                          {drama.genre && drama.genre.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 mt-2">
                              {drama.genre.slice(0, 3).map((tag: string, idx: number) => (
                                <span key={idx} className="tag-pill text-[10px]">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        <DecoyShield seed={drama.title} />
                      </SafeRouteTrigger>
                    ))}
                  </div>
                )}

                {isMelolo && searchResults && searchResults.length > 0 && (
                  <div className="grid gap-3">
                    {searchResults.map((book: any, index: number) => (
                      <SafeRouteTrigger
                        key={book.book_id}
                        to={`/detail/melolo/${book.book_id}`}
                        onClick={handleSearchClose}
                        className="relative flex gap-4 p-4 rounded-2xl bg-card hover:bg-muted transition-[color,background-color,border-color,opacity,transform] text-left animate-fade-up overflow-hidden"
                        style={{ animationDelay: `${index * 50}ms` }}
                      >
                        <div className="w-16 h-24 bg-muted rounded-xl flex-shrink-0 overflow-hidden">
                          {book.thumb_url ? (
                            <ProtectedCover
                              src={optimizeThumb(book.thumb_url)}
                              className="w-full h-full"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-muted">
                              <span className="text-xs text-muted-foreground">No Img</span>
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <ProtectedHeading level={3} className="font-display font-semibold text-foreground truncate">{book.book_name}</ProtectedHeading>
                          {book.abstract && (
                            <p className="text-sm text-muted-foreground line-clamp-2 mt-2">
                              {book.abstract}
                            </p>
                          )}
                          {(book.tags?.length || book.stat_infos?.length) ? (
                            <div className="flex flex-wrap gap-1.5 mt-2">
                               <span className="tag-pill text-[10px]">
                                  {book.tags?.[0] || book.stat_infos?.[0]}
                               </span>
                            </div>
                          ) : null}
                        </div>
                        <DecoyShield seed={book.book_name} />
                      </SafeRouteTrigger>
                    ))}
                  </div>
                )}



                {isFreeReels && searchResults && searchResults.length > 0 && (
                  <div className="grid gap-3">
                    {searchResults.map((book: any, index: number) => (
                      <SafeRouteTrigger
                        key={book.key}
                        to={`/detail/freereels/${book.key}`}
                        onClick={handleSearchClose}
                        className="relative flex gap-4 p-4 rounded-2xl bg-card hover:bg-muted transition-[color,background-color,border-color,opacity,transform] text-left animate-fade-up overflow-hidden"
                        style={{ animationDelay: `${index * 50}ms` }}
                      >
                        <ProtectedCover
                          src={optimizeThumb(book.cover)}
                          className="w-16 h-24 rounded-xl flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <ProtectedHeading level={3} className="font-display font-semibold text-foreground truncate">{book.title}</ProtectedHeading>
                          {book.desc && (
                            <p className="text-sm text-muted-foreground line-clamp-2 mt-2">
                              {book.desc}
                            </p>
                          )}
                          {book.content_tags && book.content_tags.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 mt-2">
                              {book.content_tags.slice(0, 3).map((tag: string, idx: number) => (
                                <span key={idx} className="tag-pill text-[10px]">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        <DecoyShield seed={book.title} />
                      </SafeRouteTrigger>
                    ))}
                  </div>
                )}

                {isDramaNova && searchResults && searchResults.length > 0 && (
                  <div className="grid gap-3">
                    {searchResults.map((drama: any, index: number) => (
                      <SafeRouteTrigger
                        key={drama.dramaId}
                        to={`/detail/dramanova/${drama.dramaId}`}
                        onClick={handleSearchClose}
                        className="relative flex gap-4 p-4 rounded-2xl bg-card hover:bg-muted transition-[color,background-color,border-color,opacity,transform] text-left animate-fade-up overflow-hidden"
                        style={{ animationDelay: `${index * 50}ms` }}
                      >
                        <ProtectedCover
                          src={optimizeThumb(drama.posterImgUrl)}
                          className="w-16 h-24 rounded-xl flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <ProtectedHeading level={3} className="font-display font-semibold text-foreground truncate">{drama.title}</ProtectedHeading>
                          {drama.description && (
                            <p className="text-sm text-muted-foreground line-clamp-2 mt-2">
                              {drama.description}
                            </p>
                          )}
                          {drama.categoryNames && drama.categoryNames.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 mt-2">
                              {drama.categoryNames.slice(0, 3).map((tag: string, idx: number) => (
                                <span key={idx} className="tag-pill text-[10px]">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        <DecoyShield seed={drama.title} />
                      </SafeRouteTrigger>
                    ))}
                  </div>
                )}

                {isGoodShort && searchResults && searchResults.length > 0 && (
                  <div className="grid gap-3">
                    {searchResults.map((book: any, index: number) => (
                      <SafeRouteTrigger
                        key={book.bookId}
                        to={`/detail/goodshort/${book.bookId}`}
                        onClick={handleSearchClose}
                        className="relative flex gap-4 p-4 rounded-2xl bg-card hover:bg-muted transition-[color,background-color,border-color,opacity,transform] text-left animate-fade-up overflow-hidden"
                        style={{ animationDelay: `${index * 50}ms` }}
                      >
                        <ProtectedCover
                          src={optimizeThumb(book.cover)}
                          className="w-16 h-24 rounded-xl flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <ProtectedHeading level={3} className="font-display font-semibold text-foreground truncate">{book.bookName}</ProtectedHeading>
                          {book.introduction && (
                            <p className="text-sm text-muted-foreground line-clamp-2 mt-2">
                              {book.introduction}
                            </p>
                          )}
                          {book.labels && book.labels.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 mt-2">
                              {book.labels.slice(0, 3).map((tag: string, idx: number) => (
                                <span key={idx} className="tag-pill text-[10px]">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                          {book.viewCountDisplay && (
                            <span className="inline-block mt-2 text-[10px] text-muted-foreground">
                              👁 {book.viewCountDisplay}
                            </span>
                          )}
                        </div>
                        <DecoyShield seed={book.bookName} />
                      </SafeRouteTrigger>
                    ))}
                  </div>
                )}

                {isPineDrama && searchResults && searchResults.length > 0 && (
                  <div className="grid gap-3">
                    {searchResults.map((drama: any, index: number) => (
                      <SafeRouteTrigger
                        key={drama.collection_id}
                        to={`/detail/pinedrama/${drama.collection_id}`}
                        onClick={handleSearchClose}
                        className="relative flex gap-4 p-4 rounded-2xl bg-card hover:bg-muted transition-[color,background-color,border-color,opacity,transform] text-left animate-fade-up overflow-hidden"
                        style={{ animationDelay: `${index * 50}ms` }}
                      >
                        <ProtectedCover
                          src={optimizeThumb(drama.cover)}
                          className="w-16 h-24 rounded-xl flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <ProtectedHeading level={3} className="font-display font-semibold text-foreground truncate">{drama.title}</ProtectedHeading>
                          {drama.description && (
                            <p className="text-sm text-muted-foreground line-clamp-2 mt-2">
                              {drama.description}
                            </p>
                          )}
                          {drama.tags && drama.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 mt-2">
                              {drama.tags.slice(0, 3).map((tag: string, idx: number) => (
                                <span key={idx} className="tag-pill text-[10px]">
                                  {tag.replace(/<\/?em>/g, "")}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        <DecoyShield seed={drama.title} />
                      </SafeRouteTrigger>
                    ))}
                  </div>
                )}

                {isFlickReels && searchResults && searchResults.length > 0 && (
                  <div className="grid gap-3">
                    {searchResults.map((drama: any, index: number) => (
                      <SafeRouteTrigger
                        key={`${drama.playletId}-${index}`}
                        to={`/detail/flickreels/${drama.playletId}`}
                        onClick={handleSearchClose}
                        className="relative flex gap-4 p-4 rounded-2xl bg-card hover:bg-muted transition-[color,background-color,border-color,opacity,transform] text-left animate-fade-up overflow-hidden"
                        style={{ animationDelay: `${index * 50}ms` }}
                      >
                        <ProtectedCover
                          src={optimizeThumb(drama.cover)}
                          className="w-16 h-24 rounded-xl flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <ProtectedHeading level={3} className="font-display font-semibold text-foreground truncate">{drama.title}</ProtectedHeading>
                          {drama.description && (
                            <p className="text-sm text-muted-foreground line-clamp-2 mt-2">
                              {drama.description}
                            </p>
                          )}
                          {drama.tags && drama.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 mt-2">
                              {drama.tags.slice(0, 3).map((tag: string, idx: number) => (
                                <span key={idx} className="tag-pill text-[10px]">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        <DecoyShield seed={drama.title} />
                      </SafeRouteTrigger>
                    ))}
                  </div>
                )}

                {!isSearching && isSearchError && normalizedQuery && (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground">{t.header.searchError(normalizedQuery, platformInfo.name)}</p>
                  </div>
                )}

                {!isSearching && !isSearchError && searchResults && searchResults.length === 0 && normalizedQuery && (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground">{t.header.searchEmpty(normalizedQuery, platformInfo.name)}</p>
                  </div>
                )}

                {!normalizedQuery && (
                  <div className="text-center py-12">
                    <Search className="w-12 h-12 text-muted-foreground/50 mx-auto mb-4" />
                    <p className="text-muted-foreground">{t.header.searchPrompt(platformInfo.name)}</p>
                  </div>
                )}
              </div>
    </div>
  );
}
