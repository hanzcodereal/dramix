export function optimizeCover(url: string | undefined, width = 400): string {
  if (!url) return "";
  if (url.includes("wsrv.nl")) return url;
  return `https://wsrv.nl/?url=${encodeURIComponent(url)}&w=${width}&output=webp&q=80`;
}

export function optimizeBg(url: string | undefined): string {
  if (!url) return "";
  if (url.includes("wsrv.nl")) return url;
  return `https://wsrv.nl/?url=${encodeURIComponent(url)}&w=600&output=webp&q=40&blur=5`;
}

export function optimizePoster(url: string | undefined, width = 600): string {
  if (!url) return "";
  if (url.includes("wsrv.nl")) return url;
  return `https://wsrv.nl/?url=${encodeURIComponent(url)}&w=${width}&output=webp&q=85`;
}

export function optimizeThumb(url: string | undefined): string {
  if (!url) return "";
  if (url.includes("wsrv.nl")) return url;
  return `https://wsrv.nl/?url=${encodeURIComponent(url)}&w=128&h=192&fit=cover&output=webp&q=75`;
}

export function optimizeBanner(url: string | undefined): string {
  if (!url) return "";
  if (url.includes("wsrv.nl")) return url;
  return `https://wsrv.nl/?url=${encodeURIComponent(url)}&w=1200&output=webp&q=80`;
}
