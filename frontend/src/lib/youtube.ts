const YOUTUBE_ID_REGEX = /^[A-Za-z0-9_-]{11}$/;

const YOUTUBE_HOSTS = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "music.youtube.com",
  "studio.youtube.com",
  "youtube-nocookie.com",
  "www.youtube-nocookie.com",
  "youtu.be",
  "www.youtu.be",
]);

const YOUTUBE_PATH_PREFIXES = new Set(["embed", "shorts", "live", "v", "e", "video"]);

/**
 * Extracts a canonical 11-character YouTube video ID from a raw ID, YouTube URL,
 * or <iframe> embed snippet. Returns null if no valid ID can be determined.
 */
export function extractYouTubeVideoId(rawInput: string, depth = 0): string | null {
  if (depth > 2 || typeof rawInput !== "string") return null;

  const trimmed = rawInput.trim();
  if (!trimmed) return null;

  // Handle pasted <iframe> embed snippets
  const iframeSrcMatch = trimmed.match(/<iframe[^>]+src=["']([^"']+)["']/i);
  if (iframeSrcMatch?.[1]) {
    return extractYouTubeVideoId(iframeSrcMatch[1], depth + 1);
  }

  // Plain 11-character ID (or ID with stray query/hash like ?si=... or &t=...)
  if (YOUTUBE_ID_REGEX.test(trimmed)) {
    return trimmed;
  }
  const idWithParamsMatch = trimmed.match(/^([A-Za-z0-9_-]{11})(?:[?&#].*)$/);
  if (idWithParamsMatch?.[1] && !trimmed.includes("://") && !trimmed.includes(".")) {
    return idWithParamsMatch[1];
  }

  // Normalize URLs entered without a scheme (e.g. youtube.com/watch?v=..., youtu.be/...)
  const candidateUrl = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : /^(?:[\w-]+\.)?(?:youtube\.com|youtube-nocookie\.com|youtu\.be)\//i.test(trimmed)
      ? `https://${trimmed}`
      : null;

  if (!candidateUrl) return null;

  let parsed: URL;
  try {
    parsed = new URL(candidateUrl);
  } catch {
    return null;
  }

  const host = parsed.hostname.toLowerCase();
  if (!YOUTUBE_HOSTS.has(host)) return null;

  if (host === "youtu.be" || host === "www.youtu.be") {
    const seg = parsed.pathname.split("/").filter(Boolean)[0];
    return seg && YOUTUBE_ID_REGEX.test(seg) ? seg : null;
  }

  // Check ?v= or ?vi= (also recovers double-wrapped links like ?v=https://youtu.be/...)
  const vParam = parsed.searchParams.get("v") ?? parsed.searchParams.get("vi");
  if (vParam) {
    if (YOUTUBE_ID_REGEX.test(vParam)) return vParam;
    const nested = extractYouTubeVideoId(vParam, depth + 1);
    if (nested) return nested;
  }

  // Check /attribution_link?u=/watch?v=...
  const uParam = parsed.searchParams.get("u");
  if (uParam) {
    const path = uParam.startsWith("/") ? uParam : `/${uParam}`;
    const nested = extractYouTubeVideoId(`https://www.youtube.com${path}`, depth + 1);
    if (nested) return nested;
  }

  // Check /embed/<id>, /shorts/<id>, /live/<id>, /v/<id>, /e/<id>, /video/<id>
  const segments = parsed.pathname.split("/").filter(Boolean);
  if (segments.length >= 2 && YOUTUBE_PATH_PREFIXES.has(segments[0].toLowerCase())) {
    const candidate = segments[1];
    if (YOUTUBE_ID_REGEX.test(candidate)) return candidate;
  }

  return null;
}

/**
 * Returns a clean YouTube video ID if extractable, otherwise the trimmed input.
 */
export function normalizeYouTubeVideoId(rawInput: string): string {
  return extractYouTubeVideoId(rawInput) ?? rawInput.trim();
}
