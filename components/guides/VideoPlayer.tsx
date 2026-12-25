"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * Shows the video's own picture and loads YouTube only after a press on play,
 * so the page stays fast and YouTube gets nothing from visitors who do not
 * watch. The privacy page describes this: keep the two in step.
 */
export function VideoPlayer({ id, title, image }: { id: string; title: string; image: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video overflow-hidden rounded-[1.5rem] bg-ink-900 shadow-elevation-3 sm:rounded-[2rem]">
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
          <Image src={image} alt="" fill sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" />
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 flex h-14 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-ink-900/85 text-white transition-colors group-hover:bg-terracotta-600"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
              <path d="M8 5.5v13l11-6.5z" />
            </svg>
          </span>
          <span className="sr-only">Play video: {title}</span>
        </button>
      )}
    </div>
  );
}
