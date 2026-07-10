interface BrandingLinkPreviewFormProps {
  enabled?: boolean;
  onEnabledChange?: (v: boolean) => void;
  title?: string | null;
  onTitleChange?: (v: string) => void;
  description?: string | null;
  onDescriptionChange?: (v: string) => void;
  imageUrl?: string | null;
  onImageChange?: (v: string | null) => void;
  faviconUrl?: string | null;
  onFaviconChange?: (v: string | null) => void;
  inheritanceHint?: string;
}

export function BrandingLinkPreviewForm(_props: BrandingLinkPreviewFormProps) {
  return null;
}
