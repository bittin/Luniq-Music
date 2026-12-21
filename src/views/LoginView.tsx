/**
 * Koe's way in. UI only for now: the Spotify door and the guest door are laid out and focusable,
 * but neither is wired to auth yet. The room is dark; the rail of covers on the right lights it.
 */
import type { CSSProperties } from "react";
import { ArrowRight, UserRound } from "lucide-react";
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
}

function Way({ icon, title, note, main }: WayProps) {
  return (
    <li>
      <button type="button" className="lp-way" aria-label={`${title}. ${note}`}>
        <span className={`lp-way-icon${main ? " is-main" : ""}`} aria-hidden>
          {icon}
        </span>
        <span className="lp-way-text">
          <span className="lp-way-title">{title}</span>
          <span className="lp-way-note">{note}</span>
        </span>
        <ArrowRight className="lp-way-go" size={16} strokeWidth={2} aria-hidden />
      </button>
    </li>
  );
}

export function LoginView() {
  return (
    <div className="lp-root" style={{ "--lp-base-delay": "120ms" } as CSSProperties}>
      <header className="lp-drag" data-tauri-drag-region>
        <CaptionButtons />
      </header>

      <CoverFlow />

      <div className="lp-scroll">
        <div className="lp-side">
          <div className="lp-brand" data-tauri-drag-region>
            <BrandMark className="lp-brand-mark" data-tauri-drag-region />
            <span className="lp-brand-word" data-tauri-drag-region>
              Koe
            </span>
          </div>

          <main className="lp-column">
            <h1 className="lp-hero" aria-label="All your music. One player.">
              <span className="lp-line" aria-hidden>
                <span style={{ "--d": "0ms" } as CSSProperties}>All your music.</span>
              </span>
              <span className="lp-line lp-line-dim" aria-hidden>
                <span style={{ "--d": "90ms" } as CSSProperties}>One player.</span>
              </span>
            </h1>

            <p className="lp-lede">
              Spotify when you sign in, YouTube when you don&rsquo;t. One library, wherever the
              song lives.
            </p>

            <ul className="lp-ways">
              <Way
                main
                icon={<SpotifyIcon className="w-[23px] h-[23px]" />}
                title="Continue with Spotify"
                note="Plays through your Spotify account"
              />
              <Way
                icon={<UserRound size={19} strokeWidth={1.8} />}
                title="Continue as guest"
                note="No account. Plays from YouTube, nothing leaves this PC"
              />
            </ul>

            <p className="lp-footnote">
              Spotify playback needs Premium. Guest mode needs no sign-in.
            </p>
          </main>
        </div>
      </div>
    </div>
  );
}
