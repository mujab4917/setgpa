"use client";

import Image from "next/image";
import { useState } from "react";

import { GuideCover } from "@/components/guides/GuideCover";
import type { ArtId } from "@/data/articles/types";

/**
 * Shows the video's own picture and loads YouTube only after a press on play,
 * so the page stays fast and YouTube gets nothing from visitors who do not
 * watch. The privacy page describes this: keep the two in step.
 */
export function VideoPlayer({
  id,
  title,
  image,
  art = "gpa",
  sizes,
}: {
  id: string;
  title: string;
  image?: string;
  /** Drawn picture for a video that has no image file. */
  art?: ArtId;
  /** How wide the picture is shown, so the browser fetches a sharp enough one. */
  sizes: string;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="@container relative aspect-video overflow-hidden rounded-xl bg-ink-900">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 h-full w-full">
          {image ? (
            <Image src={image} alt="" fill sizes={sizes} className="object-cover transition-transform duration-500 group-hover:scale-110 motion-reduce:transform-none" />
          ) : (
            <GuideCover cover={{ art, tone: "cream" }} className="h-full w-full transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none" />
          )}
          {/* At the bottom, so it does not cover the words in the middle of a picture. */}
          <span
            aria-hidden="true"
            className="guide-ring absolute bottom-2.5 left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full bg-white text-terracotta-600 drop-shadow-[0_3px_8px_rgba(0,0,0,0.45)] transition-[scale] duration-150 group-hover:scale-110 @max-[15rem]:bottom-1.5 @max-[15rem]:h-9 @max-[15rem]:w-9 @min-[32rem]:bottom-4 @min-[32rem]:h-16 @min-[32rem]:w-16"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" className="h-6 w-6 @max-[15rem]:h-4 @max-[15rem]:w-4 @min-[32rem]:h-8 @min-[32rem]:w-8">
              <path d="M9 6.5v11l9-5.5z" />
            </svg>
          </span>
          <span className="sr-only">Play video: {title}</span>
        </button>
      )}
    </div>
  );
}
