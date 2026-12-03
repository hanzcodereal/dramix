"use client";

import Image from "next/image";
import { usePlatform } from "@/hooks/usePlatform";
import { cn } from "@/lib/utils";

export function PlatformChips() {
  const { currentPlatform, setPlatform, platforms } = usePlatform();

  return (
    <div className="-mx-4 px-4 flex items-center gap-2 overflow-x-auto scrollbar-hide">
      {platforms.map((platform) => {
        const active = platform.id === currentPlatform;
        return (
          <button
            key={platform.id}
            onClick={() => setPlatform(platform.id)}
            aria-pressed={active}
            className={cn(
              "flex-shrink-0 inline-flex items-center gap-2 h-9 pl-2 pr-3.5 rounded-lg text-sm font-medium border transition-colors duration-150",
              active
                ? "bg-secondary text-foreground border-transparent"
                : "border-border text-muted-foreground state-layer"
            )}
          >
            <span className="relative w-5 h-5 rounded-[5px] overflow-hidden flex-shrink-0">
              <Image
                src={platform.logo}
                alt=""
                fill
                className="object-cover"
                sizes="20px"
              />
            </span>
            {platform.name}
          </button>
        );
      })}
    </div>
  );
}
