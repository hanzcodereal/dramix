"use client";

import { AlertCircle, RefreshCw } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { getTranslations } from "@/lib/i18n";

interface UnifiedErrorDisplayProps {
  message?: string;
  onRetry?: () => void;
  title?: string;
  retryLabel?: string;
}

export function UnifiedErrorDisplay({ 
  message, 
  title,
  onRetry,
  retryLabel
}: UnifiedErrorDisplayProps) {
  const { displayLanguage } = useLanguage();
  const t = getTranslations(displayLanguage);
  const resolvedTitle = title ?? t.error.defaultTitle;
  const resolvedMessage = message ?? t.error.defaultMessage;
  const resolvedRetryLabel = retryLabel ?? t.error.retry;

  return (
    <div className="flex flex-col items-center justify-center p-8 md:p-12 text-center space-y-6 bg-card rounded-2xl border border-border mx-auto max-w-4xl w-full">
      <div className="rounded-full bg-destructive/15 p-4">
        <AlertCircle className="w-8 h-8 text-destructive" />
      </div>
      <div className="space-y-2">
        <h3 className="font-medium text-lg md:text-xl text-foreground">{resolvedTitle}</h3>
        <p className="text-sm text-muted-foreground max-w-sm mx-auto">
          {resolvedMessage}
        </p>
      </div>
      {onRetry && (
        <button 
          onClick={onRetry}
          className="flex items-center gap-2 px-6 py-2.5 h-10 rounded-full bg-secondary text-secondary-foreground text-sm font-medium state-layer"
        >
          <RefreshCw className="w-4 h-4" />
          <span>{resolvedRetryLabel}</span>
        </button>
      )}
    </div>
  );
}
