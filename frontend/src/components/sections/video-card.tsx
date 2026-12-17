"use client";

import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";
import { useState } from "react";
import type { Video } from "@/types/content";
import { Reveal } from "@/components/motion/reveal";
import { normalizeYouTubeVideoId } from "@/lib/youtube";

export function VideoCard({ video, featured = false }: { video: Video; featured?: boolean }) {
  const [playing, setPlaying] = useState(false);
  const [playerLoading, setPlayerLoading] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const videoId = normalizeYouTubeVideoId(video.youtubeVideoId);
  const imageUrl = `https://i.ytimg.com/vi/${encodeURIComponent(videoId)}/hqdefault.jpg`;

  return (
    <Reveal>
      <article className={`video-card ${featured ? "video-card-featured" : ""}`}>
        <div className="video-frame">
          {playing ? (
            <>
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                onLoad={() => setPlayerLoading(false)}
              />
              {playerLoading && (
                <span className="iframe-loading" role="status" aria-label="Loading video player">
                  <i />
                </span>
              )}
            </>
          ) : (
            <>
              {!imageFailed ? (
                <Image
                  src={imageUrl}
                  alt={`Thumbnail for ${video.title}`}
                  fill
                  sizes={
                    featured ? "(max-width: 760px) 100vw, 65vw" : "(max-width: 760px) 100vw, 34vw"
                  }
                  className="video-thumbnail"
                  onError={() => setImageFailed(true)}
                />
              ) : (
                <div className="video-thumbnail-fallback" aria-hidden="true">
                  <span>
                    ASTRA
                    <br />
                    FILM
                  </span>
                </div>
              )}
              <button
                className="video-play-button"
                type="button"
                aria-label={`Play ${video.title}`}
                onClick={() => {
                  setPlayerLoading(true);
                  setPlaying(true);
                }}
              >
                <Play size={18} fill="currentColor" />
                <span>Play film</span>
              </button>
            </>
          )}
        </div>
        <div className="video-card-copy">
          <div>
            <p className="video-category">
              {video.category}
              {video.isSample && <span> / preview</span>}
            </p>
            <h3>{video.title}</h3>
            <p className="video-description">{video.description}</p>
          </div>
          <a
            className="video-external"
            href={`https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${video.title} on YouTube`}
          >
            <ArrowUpRight size={17} />
          </a>
        </div>
      </article>
    </Reveal>
  );
}
