import { VideoCredits } from "@/components/guides/VideoCredits";
import { VideoPlayer } from "@/components/guides/VideoPlayer";
import { Container } from "@/components/ui/Container";
import { videos } from "@/data/videos";
import { socialLinks } from "@/lib/site-config";

/**
 * The three newest YouTube videos on the homepage: a row of three on wide
 * screens, one you swipe along on phones, so the section stays one screen tall.
 * Nothing loads from YouTube until play is pressed (see VideoPlayer).
 */
export function HomeVideos() {
  const latest = videos.slice(0, 3);
  const channel = socialLinks.find((link) => link.name === "YouTube")?.href;
  if (latest.length === 0) return null;

  return (
    <section aria-labelledby="home-videos-heading" className="bg-brand-50 py-9 sm:py-12">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="home-videos-heading" className="text-2xl font-bold text-ink-900 sm:text-4xl">
            Video guides
          </h2>
          {channel && (
            <a
              href={channel}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center rounded-full border border-ink-900/15 bg-white px-4 text-sm font-bold text-terracotta-700 transition-colors hover:border-terracotta-600"
            >
              SetGPA on YouTube
            </a>
          )}
        </div>

        <ul className="-mx-4 mt-4 flex snap-x scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mt-7 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0">
          {latest.map((video) => (
            <li key={video.id} className="w-[82%] shrink-0 snap-start sm:w-auto">
              <article className="h-full rounded-2xl border border-ink-900/10 bg-white p-2.5 shadow-elevation-1">
                <VideoPlayer
                  id={video.id}
                  title={video.title}
                  image={video.image}
                  art={video.art}
                  sizes="(min-width: 640px) 33vw, 82vw"
                />
                <div className="px-1.5 pt-2.5">
                  <h3 className="text-[15px] font-bold leading-snug text-ink-900 lg:text-base">{video.title}</h3>
                  <p className="mt-1.5 line-clamp-2 text-sm leading-snug text-ink-700">{video.summary}</p>
                  <p className="mt-1.5 text-xs font-bold text-terracotta-700">{video.length}</p>
                  <VideoCredits video={video} />
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
