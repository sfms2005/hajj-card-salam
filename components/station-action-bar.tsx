"use client";

import { Download, Share2 } from "lucide-react";

type StationActionBarProps = {
  onDownload: () => void;
  onShare: () => void;
  downloadLabel?: string;
  shareLabel?: string;
};

export function StationActionBar({
  onDownload,
  onShare,
  downloadLabel = "تحميل البطاقة",
  shareLabel = "مشاركة",
}: StationActionBarProps) {
  return (
    <div className="flex w-full max-w-sm flex-row-reverse flex-wrap items-stretch justify-center gap-3 sm:max-w-md">
      <button
        type="button"
        onClick={onShare}
        className="inline-flex min-h-[3rem] flex-1 items-center justify-center gap-2 rounded-full border border-[rgba(201,162,39,0.35)] bg-[#fcfaf3] px-5 py-3 text-sm font-semibold text-[#2c2416] shadow-sm transition hover:border-[rgba(201,162,39,0.65)] hover:bg-[#fdfaf0] active:scale-[0.98] sm:min-w-[8.5rem]"
      >
        <Share2 className="size-[18px] shrink-0" strokeWidth={1.75} />
        {shareLabel}
      </button>
      <button
        type="button"
        onClick={onDownload}
        className="salam-cta-gold inline-flex min-h-[3rem] flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold sm:min-w-[8.5rem]"
      >
        <Download className="size-[18px] shrink-0" strokeWidth={1.75} />
        {downloadLabel}
      </button>
    </div>
  );
}
