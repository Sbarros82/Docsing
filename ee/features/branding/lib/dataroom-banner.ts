export type DataroomBannerKind = "image" | "video" | "youtube" | "none";

type ClassifiedBanner =
  | { kind: "none"; src: null; youtubeId?: undefined }
  | { kind: "youtube"; src: string; youtubeId: string }
  | { kind: "video"; src: string; youtubeId?: undefined }
  | { kind: "image"; src: string; youtubeId?: undefined };

function extractYoutubeId(url: string): string | null {
  const m = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/,
  );
  return m ? m[1] : null;
}

export function classifyDataroomBanner(
  src: string | null | undefined,
): ClassifiedBanner {
  if (!src) return { kind: "none", src: null };

  if (/youtube\.com|youtu\.be/.test(src)) {
    const youtubeId = extractYoutubeId(src);
    if (youtubeId) return { kind: "youtube", src, youtubeId };
  }

  if (/\.(mp4|webm|ogg)(\?|$)/i.test(src)) {
    return { kind: "video", src };
  }

  return { kind: "image", src };
}
