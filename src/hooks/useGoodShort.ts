import { useQuery, useInfiniteQuery } from "@tanstack/react-query";
import type { GoodShortRankListResponse, GoodShortForYouResponse, GoodShortItem } from "@/types/goodshort";
import { fetchJson } from "@/lib/fetcher";
import { useLanguage } from "@/hooks/useLanguage";

function extractRankItems(data: GoodShortRankListResponse): GoodShortItem[] {
  if (!data?.data?.records?.[0]?.items) return [];
  return data.data.records[0].items;
}

export function useGoodShortLatest() {
  const { language } = useLanguage();

  return useQuery({
    queryKey: ["goodshort", "latest", language],
    queryFn: async () => {
      const data = await fetchJson<GoodShortRankListResponse>(`/api/goodshort/latest?lang=${language}`);
      return extractRankItems(data);
    },
    staleTime: 5 * 60 * 1000,
  });
}

export function useGoodShortTrending() {
  const { language } = useLanguage();

  return useQuery({
    queryKey: ["goodshort", "trending", language],
    queryFn: async () => {
      const data = await fetchJson<GoodShortRankListResponse>(`/api/goodshort/trending?lang=${language}`);
      return extractRankItems(data);
    },
    staleTime: 5 * 60 * 1000,
  });
}

export function useInfiniteGoodShortForYou() {
  const { language } = useLanguage();

  return useInfiniteQuery({
    queryKey: ["goodshort", "foryou", language],
    queryFn: async ({ pageParam = 1 }: { pageParam: number }) => {
      return fetchJson<GoodShortForYouResponse>(`/api/goodshort/foryou?page=${pageParam}&lang=${language}`);
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      if (!lastPage?.data?.records || lastPage.data.records.length === 0 || allPages.length >= 50) {
        return undefined;
      }
      if (lastPage.data.current < lastPage.data.pages) {
        return allPages.length + 1;
      }
      return undefined;
    },
  });
}

export function useGoodShortSearch(query: string) {
  const { language } = useLanguage();

  return useQuery({
    queryKey: ["goodshort", "search", query, language],
    queryFn: async () => {
      if (!query) return [];
      const data = await fetchJson<any>(`/api/goodshort/search?query=${encodeURIComponent(query)}&lang=${language}`);
      return data?.data?.searchResult?.records || [];
    },
    enabled: !!query,
    staleTime: 5 * 60 * 1000,
  });
}

export function useGoodShortDetail(bookId: string) {
  const { language } = useLanguage();

  return useQuery({
    queryKey: ["goodshort", "detail", bookId, language],
    queryFn: async () => {
      if (!bookId) throw new Error("Book ID tidak diberikan");
      const data = await fetchJson<any>(`/api/goodshort/detail?bookId=${encodeURIComponent(bookId)}&lang=${language}`);
      return data?.data;
    },
    enabled: !!bookId,
    staleTime: 5 * 60 * 1000,
  });
}

export function useGoodShortEpisodes(bookId: string) {
  const { language } = useLanguage();

  return useQuery({
    queryKey: ["goodshort", "allepisode", bookId, language],
    queryFn: async () => {
      if (!bookId) throw new Error("Book ID tidak diberikan");
      const data = await fetchJson<any>(`/api/goodshort/allepisode?bookId=${encodeURIComponent(bookId)}&lang=${language}`);
      return data?.data;
    },
    enabled: !!bookId,
    staleTime: 5 * 60 * 1000,
  });
}
