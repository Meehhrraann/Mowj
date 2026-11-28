"use client";

import AparatPlayer from "./AparatPlayer";

export default function PortfolioVideos({ videos = [], loading = false }) {
  return (
    <section id="portfolio" className="relative overflow-hidden py-10">
      {/* Background glow */}
      {/* <div className="pointer-events-none absolute -top-20 right-0 h-80 w-80 rounded-full bg-violet-600/10 blur-[120px]" /> */}
      {/* <div className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-purple-600/10 blur-[120px]" /> */}

      <div className="relative mx-auto max-w-7xl px-4">
        {/* Loading */}
        {loading && <div className="py-20 text-center text-neutral-400">در حال بارگذاری ویدیوها...</div>}

        {/* Empty
        {!loading && videos.length === 0 && (
          <div className="rounded-2xl border border-violet-500/20 bg-gradient-to-b from-[#201333]/70 to-[#100b19]/70 py-20 text-center text-neutral-400">هنوز ویدیویی منتشر نشده است.</div>
        )} */}

        {/* Videos */}
        {!loading && videos.length > 0 && (
          <div className="grid grid-cols-1 items-stretch gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {videos.map((video) => (
              <article
                key={video._id}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-violet-500/20 bg-gradient-to-b from-[#201333] to-[#100b19] shadow-[0_8px_30px_rgba(0,0,0,0.25)] transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:shadow-[0_10px_40px_rgba(139,92,246,0.10)]"
              >
                {/* Player */}
                <div className="relative overflow-hidden -mt-[3px] bg-[#070817]">
                  <AparatPlayer videoId={video.videoId} title={video.title} />
                </div>

                {/* Information */}
                <div className="flex flex-1 bg-slate-900 flex-col px-5 py-4">
                  {/* Title */}
                  <h3 className="truncate text-lg font-bold text-white">
                    <a href={`/videos/${video._id}`} className="text-white">
                      {video.title}
                    </a>
                  </h3>

                  {/* Description */}
                  <div className="mt-2 h-[64px]">
                    {video.description && <p className="video-description-scroll max-h-[64px] line-clamp-2  pr-2 text-sm leading-7 text-neutral-400">{video.description}</p>}
                  </div>

                  {/* Footer */}
                  <div className="mt-auto">
                    {/* Gradient divider */}
                    <div className="mt-4 h-px bg-gradient-to-r from-violet-500/40 via-purple-400/10 to-transparent" />

                    {/* Category */}
                    <div className="mt-4 flex min-h-[32px] items-center justify-between text-xs text-violet-300/70">
                      {video.category && <span className="inline-block rounded-lg border border-violet-400/20 bg-violet-500/10 px-3 py-1 text-xs text-violet-300">{video.category}</span>}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
