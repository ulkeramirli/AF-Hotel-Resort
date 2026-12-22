"use client";

import { ReactNode } from "react";

export type ScrollSectionVariant = "elevate" | "glide" | "parallax" | "soft";

interface ScrollSectionProps {
  children: ReactNode;
  className?: string;
  offsetY?: number;
  preserveSticky?: boolean;
  variant?: ScrollSectionVariant;
}

export default function ScrollSection({
  children,
  className = "",
}: ScrollSectionProps) {
  return <div className={className}>{children}</div>;
}
