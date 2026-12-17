import type { Metadata } from "next";
import { VideoCard } from "@/components/sections/video-card";
import { getPublished, getVideos } from "@/lib/content";
import { siteConfig } from "@/config/site";
import { normalizeYouTubeVideoId } from "@/lib/youtube";

export const metadata: Metadata = {
  title: "Watch",
  description: "Studio films, project stories and useful things in motion from Astramind.",
};

export default async function VideosPage() {
  const videos = getPublished(await getVideos());
  const videoJsonLd = {
    "@context": "https://schema.org",
    "@graph": videos
      .filter((video) => !video.isSample)
      .map((video) => {
        const videoId = normalizeYouTubeVideoId(video.youtubeVideoId);
        return {
          "@type": "VideoObject",
          name: video.title,
          description: video.description,
          thumbnailUrl: `https://i.ytimg.com/vi/${encodeURIComponent(videoId)}/hqdefault.jpg`,
          embedUrl: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}`,
          uploadDate: video.publishedAt,
          url: new URL("/videos", siteConfig.url).toString(),
        };
      }),
  };
  return (
    <main className="page-main">
      {videoJsonLd["@graph"].length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(videoJsonLd).replace(/</g, "\\u003c") }}
        />
      )}
      <section className="page-hero container-shell">
        <p className="eyebrow">
          <span className="eyebrow-dot" /> The video room
        </p>
        <h1>
          Good stories
          <br />
          <span>in motion.</span>
        </h1>
        <div className="page-hero-bottom">
          <p>
            Studio films, project stories and useful little glimpses of how ideas become
            experiences.
          </p>
          <span>
            {String(videos.length).padStart(2, "0")} films
            <br />
            to explore
          </span>
        </div>
      </section>
      <section className="section-pad video-gallery-section">
        <div className="container-shell">
          {videos.length ? (
            <div className="video-gallery-grid">
              {videos.map((video, index) => (
                <VideoCard video={video} featured={index === 0} key={video.id} />
              ))}
            </div>
          ) : (
            <div className="empty-state empty-state-large">
              <span className="empty-state-symbol">✳</span>
              <h2>
                Good things are
                <br />
                coming into focus.
              </h2>
              <p>New films and project stories will appear here soon.</p>
            </div>
          )}
          {videos.some((video) => video.isSample) && (
            <p className="content-note">
              The visible sample player is for interaction preview only. Add the approved YouTube
              video IDs before launch.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
