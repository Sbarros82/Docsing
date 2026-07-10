import React from "react";

interface BannerEditorProps {
  banner?: string | null;
  setBanner?: (url: string | null) => void;
  setBannerBlobUrl?: (url: string | null) => void;
  sizeHint?: string;
  onUrlApplied?: () => void;
  dropZone?: React.ReactNode;
  [key: string]: unknown;
}

export function BannerEditor(_props: BannerEditorProps) {
  return null;
}
