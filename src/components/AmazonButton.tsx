"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonLinkSpec,
  type AmazonStoreRegion,
} from "@/lib/amazon";

interface AmazonButtonProps extends AmazonLinkSpec {
  label?: string;
  compact?: boolean;
  className?: string;
  liveUrl?: string | null;
  livePriceDisplay?: string | null;
  isLive?: boolean;
  regionOverride?: AmazonStoreRegion;
}

export default function AmazonButton({
  queryES,
  queryUS,
  asinES,
  asinUS,
  label,
  compact = false,
  className = "",
  liveUrl,
  livePriceDisplay,
  isLive = false,
  regionOverride,
}: AmazonButtonProps) {
  const [detectedRegion, setDetectedRegion] = useState<AmazonStoreRegion>("ES");

  useEffect(() => {
    if (regionOverride) return;
    setDetectedRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setDetectedRegion(detail);
    };
    window.addEventListener("cpmm-region-change", onChange);
    return () => window.removeEventListener("cpmm-region-change", onChange);
  }, [regionOverride]);

  const region = regionOverride ?? detectedRegion;
  const canUseLive = region === "ES" && isLive;
  const href =
    canUseLive && liveUrl
      ? liveUrl
      : buildAmazonUrl({ queryES, queryUS, asinES, asinUS }, region);
  const storeName = region === "ES" ? "Amazon España" : "Amazon USA/Latam";

  const buttonText =
    label ||
    (canUseLive && livePriceDisplay
      ? `Ver en Amazon España (${livePriceDisplay})`
      : `Ver en ${storeName}`);

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#1e271f] font-extrabold text-[#faf5ee] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#314033] ${
        compact ? "px-4 py-2 text-xs" : "px-5 py-3 text-xs sm:text-sm"
      } ${className}`}
    >
      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#e4be99] text-[10px] font-black text-[#1e271f]">
        →
      </span>
      <span>{buttonText}</span>
    </a>
  );
}
