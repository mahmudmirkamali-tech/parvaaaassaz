export function Mark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect width="48" height="48" rx="14" className="fill-sage" />
      <path
        d="M10 30c6-2 8-10 14-10s6 8 14 8"
        fill="none"
        stroke="#fffdf9"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path d="M24 12c2 4 2 8 0 12 3-2 7-2 10 0-4-1-6 2-6 5 0-4-3-6-6-5 1-4 1-8 2-12z" className="fill-surface" />
    </svg>
  );
}
