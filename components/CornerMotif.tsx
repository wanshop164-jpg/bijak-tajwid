interface CornerMotifProps {
  className?: string;
}

export function CornerMotif({ className = "" }: CornerMotifProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
    >
      <circle cx="60" cy="60" r="50" opacity="0.4" />
      <circle cx="60" cy="60" r="36" opacity="0.5" />
      <path
        d="M60 10 L74 46 L110 60 L74 74 L60 110 L46 74 L10 60 L46 46 Z"
        opacity="0.6"
      />
      <path
        d="M60 25 L68 52 L96 60 L68 68 L60 95 L52 68 L24 60 L52 52 Z"
        opacity="0.4"
      />
    </svg>
  );
}
