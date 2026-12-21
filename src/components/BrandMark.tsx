/** The Koe mark: a dark rounded tile with the waveform-teal light and a white K. */
export function BrandMark({ className, ...rest }: { className?: string } & React.SVGProps<SVGSVGElement>) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden focusable="false" {...rest}>
      <defs>
        <linearGradient id="koe-mark-bg" x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#0f3b3d" />
          <stop offset="0.55" stopColor="#0c1c22" />
          <stop offset="1" stopColor="#0a0d10" />
        </linearGradient>
        <radialGradient id="koe-mark-glow" cx="0.22" cy="0.86" r="0.8">
          <stop offset="0" stopColor="#2ee6c5" stopOpacity="0.55" />
          <stop offset="1" stopColor="#2ee6c5" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="24" height="24" rx="6.5" fill="url(#koe-mark-bg)" />
      <rect width="24" height="24" rx="6.5" fill="url(#koe-mark-glow)" />
      <rect x="0.5" y="0.5" width="23" height="23" rx="6" stroke="white" strokeOpacity="0.14" />
      <path
        d="M7.4 5.6v12.8M8.6 12.1l4.9-5.7M9 12.4l5.6 6"
        stroke="white"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="17.4" cy="16.9" r="1.35" fill="#1ed6b8" />
    </svg>
  );
}
