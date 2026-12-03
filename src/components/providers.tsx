"use client";

import { QueryClient, QueryClientProvider, QueryCache } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "next-themes";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useLanguageStore } from "@/hooks/useLanguage";

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    useLanguageStore.getState().setHydrated();
  }, []);

  const [queryClient] = useState(
    () =>
      new QueryClient({
        queryCache: new QueryCache({
            onError: (error: any) => {
                if (error?.response?.status === 429 || error?.status === 429) {
                    toast.error("Terlalu Cepat!", {
                        description: "Mohon tunggu sebentar sebelum request lagi.",
                        duration: 5000,
                    });
                }
            },
        }),
        defaultOptions: {
          queries: {
            staleTime: 5 * 60 * 1000,
            refetchOnWindowFocus: false,
            refetchOnMount: false,
            refetchOnReconnect: false,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider
        attribute="class"
        defaultTheme="dark"
        forcedTheme="dark"
        disableTransitionOnChange
      >
        <TooltipProvider>{children}</TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
