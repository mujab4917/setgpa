import type { SiteVideo } from "@/data/videos";

/** Credit and licence lines a video's picture has to carry. */
export function VideoCredits({ video, named = false }: { video: SiteVideo; named?: boolean }) {
  if (video.credits.length === 0 && !video.licence) return null;
  return (
    <p className="mt-1.5 text-[11px] leading-relaxed text-ink-700">
      {video.credits.length > 0 && (
        <>
          {named ? `Photos in the picture for "${video.title}":` : "Photos in the picture:"}{" "}
          {video.credits.map((credit, i) => (
            <span key={credit.href}>
              {i > 0 && "; "}
              <a href={credit.href} target="_blank" rel="noopener noreferrer" className="relative underline underline-offset-2">
                {credit.label}
              </a>
            </span>
          ))}
          .{" "}
        </>
      )}
      {video.licence}
    </p>
  );
}
