import { CaptionButtons } from "./CaptionButtons";

const PEANUT =
  "M150 63C194 63 225 96 225 137C225 188 178 214 178 260C178 308 230 334 230 383C230 427 195 463 150 463C105 463 70 427 70 383C70 334 122 308 122 260C122 214 75 188 75 137C75 96 106 63 150 63Z";

const ARM = "M356 126L212 260L356 394";

const WORD = ["K", "o", "e"];

const EASE = "var(--ease-lp)";

const PIVOT = { transformBox: "fill-box", transformOrigin: "center" } as const;

export function SplashScreen({ leaving = false }: { leaving?: boolean }) {
  return (
    <div
      className={`fixed inset-0 z-50 grid place-items-center bg-[#050607] transition-opacity duration-[560ms] ease-lp motion-reduce:transition-none ${
        leaving ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      data-tauri-drag-region
    >
      <div
        className={`flex flex-col items-center transition-[transform,opacity] duration-[560ms] ease-lp motion-reduce:transition-none ${
          leaving ? "scale-[1.02] opacity-0" : "scale-100 opacity-100"
        }`}
      >
        <div className="relative">
          <span
            className="pointer-events-none absolute top-1/2 left-1/2 size-[180px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0)_66%)] blur-2xl motion-reduce:animate-none"
            style={{ animation: `koe-halo 1.1s ${EASE} 750ms both` }}
            aria-hidden
          />
        <svg viewBox="0 0 512 512" className="relative size-[96px] overflow-visible" aria-hidden
          style={{ animation: `koe-mark-glow 1s ${EASE} 800ms both` }}
        >
          <g transform="translate(17 -7)">
            <g
              style={{
                ...PIVOT,
                animation: `koe-arm-swing 1.2s ${EASE} both`,
              }}
            >
              <path
                d={ARM}
                fill="none"
                stroke="white"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                strokeDasharray={1}
                style={{
                  animation: `koe-dash 0.7s ${EASE} both, koe-thicken 0.62s ${EASE} 0.6s both`,
                }}
              />
            </g>
            <g
              style={{
                ...PIVOT,
                animation: `koe-blob-swing 1.2s ${EASE} 0.06s both`,
              }}
            >
              <path
                d={PEANUT}
                fill="none"
                stroke="white"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                strokeDasharray={1}
                strokeWidth={6}
                style={{
                  animation: `koe-dash 0.85s ${EASE} 0.08s both, koe-outline-out 0.4s ${EASE} 0.92s both`,
                }}
              />
              <path
                d={PEANUT}
                fill="white"
                style={{ fillOpacity: 0, animation: `koe-fill 0.5s ${EASE} 0.92s both` }}
              />
            </g>
          </g>
        </svg>
        </div>

        <div
          className="mt-5 flex overflow-hidden font-coolvetica text-[46px] leading-[0.94] font-light text-white motion-reduce:animate-none"
          style={{ animation: `koe-track 1.7s ${EASE} 880ms both` }}
          role="img"
          aria-label="Koe"
        >
          {WORD.map((letter, index) => (
            <span
              key={index}
              className="inline-block pb-[0.06em] motion-reduce:animate-none"
              style={{
                animation: `koe-letter 0.7s ${EASE} ${900 + index * 70}ms both`,
              }}
              aria-hidden
            >
              {letter}
            </span>
          ))}
        </div>
      </div>

      <div className="absolute top-0 right-0 flex h-12 items-start" data-tauri-drag-region>
        <CaptionButtons />
      </div>
    </div>
  );
}
