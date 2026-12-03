interface LogoMarkProps {
  size?: number;
  className?: string;
}

export function LogoMark({ size = 32, className }: LogoMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 512 512"
      className={className}
      aria-hidden="true"
    >
      <rect width="512" height="512" rx="112" fill="#151A1F" />
      <path d="M150 128H260A128 128 0 0 1 260 384H150Z" fill="#CFD4DD" />
      <path
        d="M222 205L222 307L309 256Z"
        fill="#EF8A43"
        stroke="#EF8A43"
        strokeWidth="16"
        strokeLinejoin="round"
      />
    </svg>
  );
}
