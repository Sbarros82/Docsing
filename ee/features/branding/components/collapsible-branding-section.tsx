import React from "react";

interface CollapsibleBrandingSectionProps {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

export function CollapsibleBrandingSection({
  children,
}: CollapsibleBrandingSectionProps) {
  return <>{children}</>;
}
