"use client";

import React, { useEffect, useRef, useState, useId } from "react";
import { useRouter } from "next/navigation";

function makeDecoyText(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) | 0;
  }
  const tokens = ["sd", "item", "slot", "ref", "meta", "node", "view", "idx"];
  const a = tokens[Math.abs(hash) % tokens.length];
  const b = Math.abs(hash % 9973).toString(36);
  return `${a}-${b}`;
}

export interface SafeRouteTriggerProps {
  to: string;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
  onMouseEnter?: React.MouseEventHandler<HTMLDivElement>;
  onMouseLeave?: React.MouseEventHandler<HTMLDivElement>;
}

export function SafeRouteTrigger({
  to,
  children,
  className = "",
  style,
  onClick,
  onMouseEnter,
  onMouseLeave,
}: SafeRouteTriggerProps) {
  const router = useRouter();
  const uid = useId();

  const navigate = (newTab: boolean) => {
    if (!to) return;
    if (newTab) {
      window.open(to, "_blank", "noopener,noreferrer");
      return;
    }
    router.push(to);
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    const newTab = e.ctrlKey || e.metaKey || e.shiftKey;
    navigate(newTab);
  };

  const handleAuxClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button === 1) {
      e.preventDefault();
      navigate(true);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      navigate(e.ctrlKey || e.metaKey);
    }
  };

  return (
    <div
      role="link"
      tabIndex={0}
      data-sd-node={uid}
      className={`cursor-pointer select-none ${className}`}
      style={style}
      draggable={false}
      onClick={handleClick}
      onAuxClick={handleAuxClick}
      onKeyDown={handleKeyDown}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onDragStart={(e) => e.preventDefault()}
      onContextMenu={(e) => e.preventDefault()}
    >
      {children}
    </div>
  );
}

export interface ProtectedCoverProps {
  src: string;
  className?: string;
  style?: React.CSSProperties;
  lazy?: boolean;
  contain?: boolean;
  bgPosition?: string;
  children?: React.ReactNode;
}

export function ProtectedCover({
  src,
  className = "",
  style,
  lazy = true,
  contain = false,
  bgPosition = "center",
  children,
}: ProtectedCoverProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(!lazy);

  useEffect(() => {
    if (!lazy || shouldLoad) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "250px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [lazy, shouldLoad]);

  const safeSrc = shouldLoad && src ? src.replace(/"/g, '\\"') : "";

  return (
    <div
      ref={ref}
      role="presentation"
      draggable={false}
      onDragStart={(e) => e.preventDefault()}
      onContextMenu={(e) => e.preventDefault()}
      className={`select-none ${className}`}
      style={{
        backgroundImage: safeSrc ? `url("${safeSrc}")` : undefined,
        backgroundSize: contain ? "contain" : "cover",
        backgroundPosition: bgPosition,
        backgroundRepeat: "no-repeat",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export interface ProtectedSectionProps {
  children: React.ReactNode;
  className?: string;
}

export function ProtectedSection({ children, className }: ProtectedSectionProps) {
  const uid = useId();
  return (
    <div data-sd-block={uid} className={className}>
      {children}
    </div>
  );
}

export interface ProtectedHeadingProps {
  level?: 1 | 2 | 3 | 4;
  className?: string;
  children: React.ReactNode;
}

export function ProtectedHeading({
  level = 2,
  className = "",
  children,
}: ProtectedHeadingProps) {
  return (
    <div
      role="heading"
      aria-level={level}
      className={`select-none ${className}`}
    >
      {children}
    </div>
  );
}

export interface DecoyShieldProps {
  seed?: string;
}

export function DecoyShield({ seed = "sd" }: DecoyShieldProps) {
  const uid = useId();
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none select-none absolute -left-[9999px] top-0 w-0 h-0 overflow-hidden opacity-0 text-[1px] leading-[0]"
    >
      {makeDecoyText(`${seed}-${uid}`)}
    </span>
  );
}
