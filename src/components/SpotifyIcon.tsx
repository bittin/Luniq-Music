/** Spotify's green circle and three arcs, drawn on a 24-unit grid. */
export function SpotifyIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden focusable="false">
      <circle cx="12" cy="12" r="11" fill="#1DB954" />
      <path
        d="M6.3 9.5c3.8-1.1 8.1-.7 11.4 1.25"
        stroke="#08120c"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M7 12.55c3.1-.85 6.6-.5 9.3 1.05"
        stroke="#08120c"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M7.6 15.45c2.4-.62 5.1-.35 7.2.9"
        stroke="#08120c"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
    </svg>
  );
}
