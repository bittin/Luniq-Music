/**
 * Koe's way in. UI only for now: the Spotify door and the guest door are laid out and focusable,
 * but neither is wired to auth yet. The room is dark; the rail of covers on the right lights it.
 * Everything is styled with Tailwind utilities; only runtime values ride in as CSS variables.
 */
import type { CSSProperties } from "react";
import { ArrowRight, UserRound } from "../components/icons";
import { BrandMark } from "../components/BrandMark";
import { CaptionButtons } from "../components/CaptionButtons";
import { CoverFlow } from "../components/CoverFlow";
import { SpotifyIcon } from "../components/SpotifyIcon";

interface WayProps {
  icon: React.ReactNode;
  title: string;
  note: string;
  /** The way Koe suggests: its tile is the one white thing in the list. */
  main?: boolean;
  /** Tailwind's scanner needs the delay class written out, not assembled at runtime. */
  delay: string;
}

const WAY =
  "group relative isolate flex h-16 w-full cursor-pointer items-center gap-3.5 overflow-hidden rounded-2xl py-0 pr-4 pl-3 text-left transition-[background-color,scale] duration-200 ease-lp hover:bg-white/[0.05] focus-visible:bg-white/[0.05] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-white/[0.72] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-45 motion-reduce:transition-none " +
  "before:pointer-events-none before:absolute before:inset-x-[-10%] before:inset-y-[-60%] before:-z-10 before:[background:var(--lp-cover)_center/cover_no-repeat] before:opacity-0 before:blur-[32px] before:saturate-[1.5] before:transition-opacity before:duration-[350ms] before:ease-lp hover:before:opacity-30 focus-visible:before:opacity-30 motion-reduce:before:transition-none";

function Way({ icon, title, note, main, delay }: WayProps) {
  return (
    <li className={`animate-rise motion-reduce:animate-none ${delay}`}>
      <button type="button" className={WAY} aria-label={`${title}. ${note}`}>
        <span
          className={`grid size-10 shrink-0 place-items-center rounded-[10px] ${
            main
              ? "bg-white text-black"
              : "bg-white/[0.08] text-white/90 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]"
          }`}
          aria-hidden
        >
          {icon}
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="text-[15px] leading-5 font-semibold text-white">{title}</span>
          <span className="truncate text-[13px] leading-[18px] text-white/50">{note}</span>
        </span>
        <ArrowRight
          className="shrink-0 text-white/30 transition-[translate,color] duration-[250ms] ease-lp group-hover:translate-x-[3px] group-hover:text-white group-focus-visible:text-white motion-reduce:transition-none"
          size={16}
          strokeWidth={2}
          aria-hidden
        />
      </button>
    </li>
  );
}

export function LoginView() {
  return (
    <div
      className="relative isolate flex h-dvh select-none flex-col overflow-hidden bg-base text-white"
      style={{ "--lp-base-delay": "120ms" } as CSSProperties}
      data-koe-root
    >
      <header
        className="relative z-10 flex h-12 flex-none items-start justify-end"
        data-tauri-drag-region
      >
        <CaptionButtons />
      </header>

      <CoverFlow />

      <div className="pointer-events-none relative z-[2] min-h-0 flex-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="pointer-events-auto flex min-h-full w-[calc(var(--spacing-gutter)_+_430px)] flex-col pb-10 pl-gutter">
          <div
            className="mt-1 flex w-max animate-fade items-center gap-2.5 motion-reduce:animate-none"
            data-tauri-drag-region
          >
            <BrandMark className="size-[26px]" data-tauri-drag-region />
            <span
              className="font-display text-[21px] leading-none font-bold tracking-[-0.02em] text-white"
              data-tauri-drag-region
            >
              Koe
            </span>
          </div>

          <main className="my-auto w-full max-w-[400px] pt-10 pb-6">
            <h1
              className="-ml-[0.04em] m-0 w-max font-display text-[clamp(40px,3.6vw,54px)] leading-[1.04] font-bold tracking-[-0.04em] whitespace-nowrap text-white"
              aria-label="All your music. One player."
            >
              <span className="block -mb-[0.12em] overflow-clip pb-[0.12em]" aria-hidden>
                <span
                  className="block animate-line-up [animation-delay:calc(var(--lp-base-delay,0ms)_+_var(--d,0ms))] motion-reduce:animate-none"
                  style={{ "--d": "0ms" } as CSSProperties}
                >
                  All your music.
                </span>
              </span>
              <span className="block -mb-[0.12em] overflow-clip pb-[0.12em]" aria-hidden>
                <span
                  className="block animate-line-up text-white/[0.42] [animation-delay:calc(var(--lp-base-delay,0ms)_+_var(--d,0ms))] motion-reduce:animate-none"
                  style={{ "--d": "90ms" } as CSSProperties}
                >
                  One player.
                </span>
              </span>
            </h1>

            <p className="mt-4 text-[16px] leading-[1.55] text-balance text-white/[0.62]">
              Spotify when you sign in, YouTube when you don&rsquo;t. One library, wherever the
              song lives.
            </p>

            <ul className="-ml-3 mt-8 grid w-[calc(100%_+_24px)] list-none gap-1 p-0">
              <Way
                main
                icon={<SpotifyIcon className="h-[23px] w-[23px]" />}
                title="Continue with Spotify"
                note="Plays through your Spotify account"
                delay="[animation-delay:calc(var(--lp-base-delay,0ms)_+_140ms)]"
              />
              <Way
                icon={<UserRound size={19} strokeWidth={1.8} />}
                title="Continue as guest"
                note="No account. Plays from YouTube, nothing leaves this PC"
                delay="[animation-delay:calc(var(--lp-base-delay,0ms)_+_195ms)]"
              />
            </ul>

            <p className="mt-[22px] ml-1 animate-rise text-[13px] leading-[1.5] text-white/45 [animation-delay:calc(var(--lp-base-delay,0ms)_+_260ms)] motion-reduce:animate-none">
              Spotify playback needs Premium. Guest mode needs no sign-in.
            </p>
          </main>
        </div>
      </div>
    </div>
  );
}
