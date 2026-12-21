"use client";

import { useQuery } from "@tanstack/react-query";
import { Play } from "lucide-react";
import type { Video } from "@/types/content";

export function SceneVideos() {
  const { data: videos = [] } = useQuery({
    queryKey: ["public-videos"],
    queryFn: async (): Promise<Video[]> => {
      const response = await fetch("/api/v1/videos", {
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error("Could not load videos");
      return response.json();
    },
    staleTime: 60_000,
  });

  if (videos.length === 0) return null;

  return (
    <section
      id="videos"
      className="relative overflow-hidden bg-[#0B0C0E] px-4 py-20 text-white sm:px-8 sm:py-28 lg:px-12 lg:py-32"
      aria-labelledby="home-videos-heading"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-10 flex flex-col justify-between gap-5 border-b border-white/10 pb-7 sm:flex-row sm:items-end">
          <div>
            <p className="mf-font-mono mb-3 flex items-center gap-2 text-[11px] tracking-[0.14em] text-white/55 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              Studio // In motion
            </p>
            <h2
              id="home-videos-heading"
              className="text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.03] font-semibold tracking-[-0.045em]"
            >
              Ideas worth <span className="font-normal text-white/55">watching.</span>
            </h2>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {videos.map((video) => (
            <article
              key={video.id}
              className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]"
            >
              <div className="relative aspect-video bg-black">
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.youtubeVideoId)}`}
                  title={video.title}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
                <span className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/65 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur-sm">
                  <Play size={11} fill="currentColor" /> {video.category}
                </span>
              </div>
              <div className="p-4 sm:p-5">
                <h3 className="line-clamp-2 text-base font-semibold tracking-tight">
                  {video.title}
                </h3>
                {video.description && (
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/60">
                    {video.description}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
