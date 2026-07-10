export interface ResolvedPublicLinkMeta {
  title?: string | null;
  description?: string | null;
  imageUrl?: string | null;
  faviconUrl?: string | null;
  metaTitle?: string | null;
  metaDescription?: string | null;
  metaImage?: string | null;
  metaFavicon?: string | null;
  enableCustomMetatag?: boolean;
  customLinkPreviewEnabled?: boolean;
  linkPreviewTitle?: string | null;
  linkPreviewDescription?: string | null;
  linkPreviewImage?: string | null;
  linkPreviewFavicon?: string | null;
  [key: string]: unknown;
}

type AnyBrand = Record<string, unknown> | null | undefined;

interface ResolveInput {
  link: {
    enableCustomMetatag?: boolean;
    metaTitle?: string | null;
    metaDescription?: string | null;
    metaImage?: string | null;
    metaFavicon?: string | null;
    [key: string]: unknown;
  };
  teamBrand?: AnyBrand;
  dataroomBrand?: AnyBrand;
  defaultTitle?: string | null;
}

export function resolvePublicLinkMeta(input: ResolveInput): ResolvedPublicLinkMeta {
  const { link, teamBrand, dataroomBrand, defaultTitle } = input;

  if (link.enableCustomMetatag) {
    return {
      title: link.metaTitle ?? defaultTitle ?? null,
      description: link.metaDescription ?? null,
      imageUrl: link.metaImage ?? null,
      faviconUrl: link.metaFavicon ?? null,
    };
  }

  const brand = dataroomBrand ?? teamBrand;
  const str = (v: unknown): string | null =>
    typeof v === "string" ? v : null;
  return {
    title: str(brand?.metaTitle) ?? defaultTitle ?? null,
    description: str(brand?.metaDescription),
    imageUrl: str(brand?.metaImage),
    faviconUrl: str(brand?.metaFavicon),
  };
}
