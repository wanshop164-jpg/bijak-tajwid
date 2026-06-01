import type { ReactNode } from "react";

type ArabicSize = "lg" | "xl" | "2xl" | "3xl";

interface ArabicProps {
  children: ReactNode;
  size?: ArabicSize;
  className?: string;
}

const sizeMap: Record<ArabicSize, string> = {
  lg: "text-2xl",
  xl: "text-3xl",
  "2xl": "text-4xl",
  "3xl": "text-5xl",
};

export function Arabic({ children, size = "2xl", className = "" }: ArabicProps) {
  return (
    <span
      dir="rtl"
      lang="ar"
      className={`font-arabic leading-loose ${sizeMap[size]} ${className}`}
    >
      {children}
    </span>
  );
}
