import { useState } from "react";
import type { CSSProperties, FormEvent } from "react";
import { ArrowRight, UserRound } from "../components/icons";
import { BrandMark } from "../components/BrandMark";
import { CaptionButtons } from "../components/CaptionButtons";
import { CoverFlow } from "../components/CoverFlow";
import TechText from "../components/TechText";
import { COVERS, type Cover } from "../lib/covers";

interface LoginViewProps {
  onContinue: (name: string, cover: Cover) => void;
  leaving?: boolean;
}

export function LoginView({ onContinue, leaving = false }: LoginViewProps) {
  const [name, setName] = useState("");
  const [activeCover, setActiveCover] = useState<Cover>(COVERS[0]);
  const ready = name.trim().length > 0;

  const submit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    if (!ready || leaving) return;
    onContinue(name.trim(), activeCover);
  };

  return (
    <div
      className={`relative isolate flex h-dvh select-none flex-col overflow-hidden bg-base text-white transition-[opacity,transform] duration-[420ms] ease-lp motion-reduce:transition-none ${
        leaving ? "pointer-events-none scale-[1.02] opacity-0" : "opacity-100"
      }`}
      style={{ "--lp-base-delay": "120ms" } as CSSProperties}
      data-koe-root
    >
      <header
        className="relative z-10 flex h-12 flex-none items-start justify-end"
        data-tauri-drag-region
      >
        <CaptionButtons />
      </header>

      <CoverFlow onActive={setActiveCover} />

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
              className="-ml-[0.04em] m-0 w-max font-display text-white"
              aria-label="All your music. One player."
            >
              <div className="h-[64px] w-[430px]">
                <TechText
                  text="All your music. One player."
                  fontFamily="Coolvetica"
                  fontWeight={300}
                  fontSize={50}
                  letterSpacing={0}
                  reveal="off"
                  specks={12}
                  labels={false}
                  intro="none"
                  clickKick
                  guides={false}
                />
              </div>
            </h1>

            <p className="mt-4 text-[16px] leading-[1.55] text-balance text-white/[0.62]">
              Spotify when you sign in, YouTube when you don&rsquo;t. One library, wherever the
              song lives.
            </p>

            <form
              onSubmit={submit}
              className="mt-8 flex w-full animate-rise flex-col gap-2.5 [animation-delay:calc(var(--lp-base-delay,0ms)_+_180ms)] motion-reduce:animate-none"
            >
              <label
                htmlFor="display-name"
                className="ml-1 text-[12px] tracking-[0.01em] text-white/45"
              >
                Display name
              </label>
              <div className="flex h-[58px] w-full items-center gap-3 rounded-full border border-white/[0.1] bg-white/[0.04] pr-2 pl-5 backdrop-blur-xl transition-[border-color,background-color,box-shadow] duration-200 focus-within:border-white/30 focus-within:bg-white/[0.07] focus-within:shadow-[0_0_0_4px_rgba(255,255,255,0.04),0_24px_60px_-24px_rgba(0,0,0,0.9)] hover:border-white/20">
                <UserRound size={17} strokeWidth={1.6} className="flex-none text-white/35" aria-hidden />
                <input
                  id="display-name"
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="How should Koe call you?"
                  autoComplete="off"
                  spellCheck={false}
                  maxLength={32}
                  disabled={leaving}
                  className="h-full min-w-0 flex-1 bg-transparent text-[14px] text-white outline-none placeholder:text-white/30 disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={!ready || leaving}
                  className="group flex h-10 flex-none cursor-pointer items-center gap-1.5 rounded-full bg-white pr-3.5 pl-4 text-[12.5px] font-semibold text-black transition-[background-color,color,scale,opacity] duration-200 ease-lp hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70 active:scale-[0.97] disabled:cursor-not-allowed disabled:bg-white/[0.07] disabled:text-white/25 motion-reduce:transition-none"
                >
                  Continue
                  <ArrowRight
                    className="transition-transform duration-200 ease-lp group-hover:translate-x-[2px] group-disabled:translate-x-0 motion-reduce:transition-none"
                    size={15}
                    strokeWidth={2.2}
                    aria-hidden
                  />
                </button>
              </div>
            </form>
          </main>
        </div>
      </div>
    </div>
  );
}
