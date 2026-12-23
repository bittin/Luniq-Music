import { useEffect, useRef, useState } from "react";
import { BrandMark } from "../components/BrandMark";
import { CaptionButtons } from "../components/CaptionButtons";
import { PlayerBar } from "../components/PlayerBar";
import { Library as LibraryIcon, ListMusic, LogOut, Plus, X } from "../components/icons";

interface HomeViewProps {
  name: string;
  onSignOut: () => void;
}

const GHOST =
  "grid place-items-center rounded-full text-white/40 transition-colors duration-150 hover:text-white";
const RAIL_WIDTH = 64;
const SIDEBAR_MIN = 176;
const SIDEBAR_MAX = 400;
const SIDEBAR_DEFAULT = 264;

function greeting(): string {
  const hour = new Date().getHours();
  if (hour < 5) return "Still up";
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export function HomeView({ name, onSignOut }: HomeViewProps) {
  const [queueOpen, setQueueOpen] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [sidebarWidth, setSidebarWidth] = useState(() => {
    const saved = Number(window.localStorage.getItem("koe.sidebarWidth"));
    return Number.isFinite(saved) && saved >= RAIL_WIDTH && saved <= SIDEBAR_MAX
      ? saved
      : SIDEBAR_DEFAULT;
  });
  const dragStart = useRef<{ x: number; width: number } | null>(null);
  const rail = sidebarWidth < 160;
  const initial = name.trim().charAt(0).toUpperCase() || "K";

  useEffect(() => {
    window.localStorage.setItem("koe.sidebarWidth", String(sidebarWidth));
  }, [sidebarWidth]);

  const endDrag = (): void => {
    dragStart.current = null;
    setDragging(false);
    setSidebarWidth((width) => (width < 160 ? RAIL_WIDTH : Math.max(SIDEBAR_MIN, width)));
  };

  return (
    <div
      className="relative flex h-dvh animate-koe-home select-none flex-col overflow-hidden bg-base text-white motion-reduce:animate-none"
      data-koe-root
    >
      <div className="relative flex min-h-0 flex-1 gap-2.5 px-2.5 pt-9 pb-2.5">
        <div
          className={`relative flex flex-none ${
            dragging ? "" : "transition-[width] duration-300 ease-lp motion-reduce:transition-none"
          }`}
          style={{ width: sidebarWidth }}
        >
          <aside
            key={rail ? "rail" : "full"}
            className="flex min-w-0 flex-1 animate-koe-side flex-col overflow-hidden rounded-2xl border border-white/[0.06] bg-[#0b0c0e]/70 backdrop-blur-2xl motion-reduce:animate-none"
          >
            {rail ? (
              <>
                <div
                  className="flex flex-none flex-col items-center gap-0.5 pt-3"
                  data-tauri-drag-region
                >
                  <button
                    type="button"
                    onClick={() => setSidebarWidth(SIDEBAR_DEFAULT)}
                    aria-label="Expand sidebar"
                    title="Expand sidebar"
                    className="grid size-9 flex-none place-items-center rounded-full text-white/70 transition-colors duration-150 hover:bg-white/[0.06] hover:text-white"
                  >
                    <LibraryIcon size={16} strokeWidth={1.7} />
                  </button>
                  <button
                    type="button"
                    aria-label="Create playlist"
                    title="Create playlist"
                    className="grid size-9 flex-none place-items-center rounded-full text-white/45 transition-colors duration-150 hover:bg-white/[0.06] hover:text-white"
                  >
                    <Plus size={15} strokeWidth={1.8} />
                  </button>
                </div>

                <div className="mt-2 flex min-h-0 flex-1 scroll-smooth flex-col items-center gap-2 overflow-y-auto overscroll-contain px-2 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  <span
                    className="grid size-9 flex-none place-items-center rounded-[8px] border border-white/[0.06] bg-white/[0.03] text-white/25"
                    title="Nothing here yet"
                  >
                    <ListMusic size={15} strokeWidth={1.6} />
                  </span>
                </div>

                <div className="flex flex-none flex-col items-center gap-1 border-t border-white/[0.06] py-2">
                  <span className="grid size-7 flex-none place-items-center rounded-full bg-white/[0.09] text-[11px] font-semibold text-white/85">
                    {initial}
                  </span>
                  <button
                    type="button"
                    onClick={onSignOut}
                    aria-label="Sign out"
                    title="Sign out"
                    className="grid size-7 flex-none place-items-center rounded-full text-white/35 transition-colors duration-150 hover:bg-white/[0.06] hover:text-white"
                  >
                    <LogOut size={12} strokeWidth={1.6} />
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="flex h-14 flex-none items-center gap-2.5 px-4" data-tauri-drag-region>
                  <BrandMark className="size-[26px] rounded-[7px]" data-tauri-drag-region />
                  <span
                    className="flex-1 font-coolvetica text-[22px] leading-none font-light tracking-[0.005em] text-white/95"
                    data-tauri-drag-region
                  >
                    Koe
                  </span>
                  <button
                    type="button"
                    aria-label="Create playlist"
                    title="Create playlist"
                    className="grid size-8 flex-none place-items-center rounded-full text-white/45 transition-colors duration-150 hover:bg-white/[0.07] hover:text-white"
                  >
                    <Plus size={17} strokeWidth={1.8} />
                  </button>
                </div>

                <div className="flex flex-none items-center gap-1.5 px-4 pb-2" data-tauri-drag-region>
                  <LibraryIcon size={13} strokeWidth={1.8} className="text-white/35" />
                  <span className="text-[12px] font-medium text-white/45">Playlists</span>
                  <span className="text-[11px] tabular-nums text-white/25">0</span>
                </div>

                <div className="flex min-h-0 flex-1 scroll-smooth flex-col items-center justify-center overflow-y-auto overscroll-contain px-6 pb-8 text-center [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  <span className="grid size-11 place-items-center rounded-full border border-white/[0.07] bg-white/[0.03] text-white/30">
                    <ListMusic size={17} strokeWidth={1.6} />
                  </span>
                  <p className="mt-3.5 text-[12.5px] leading-relaxed text-white/40">
                    Nothing here yet — play a track to fill your library.
                  </p>
                </div>

                <div className="flex-none border-t border-white/[0.06] p-2">
                  <div className="flex items-center gap-2.5 rounded-[10px] px-2 py-1.5">
                    <span className="grid size-8 flex-none place-items-center rounded-full bg-white/[0.09] text-[12px] font-semibold text-white/85">
                      {initial}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] font-medium text-white/90">
                        {name}
                      </span>
                      <span className="block truncate text-[11px] text-white/35">Local profile</span>
                    </span>
                    <button
                      type="button"
                      onClick={onSignOut}
                      aria-label="Sign out"
                      title="Sign out"
                      className="grid size-8 flex-none place-items-center rounded-full text-white/35 transition-colors duration-150 hover:bg-white/[0.06] hover:text-white"
                    >
                      <LogOut size={14} strokeWidth={1.6} />
                    </button>
                  </div>
                </div>
              </>
            )}
          </aside>

          <div
            role="separator"
            aria-orientation="vertical"
            aria-label="Resize sidebar"
            onPointerDown={(event) => {
              event.preventDefault();
              try {
                event.currentTarget.setPointerCapture(event.pointerId);
              } catch {
                undefined;
              }
              dragStart.current = { x: event.clientX, width: sidebarWidth };
              setDragging(true);
            }}
            onPointerMove={(event) => {
              const start = dragStart.current;
              if (!start) return;
              const next = Math.min(
                SIDEBAR_MAX,
                Math.max(RAIL_WIDTH, Math.round(start.width + event.clientX - start.x)),
              );
              setSidebarWidth(next < 160 ? RAIL_WIDTH : Math.max(SIDEBAR_MIN, next));
            }}
            onPointerUp={(event) => {
              try {
                event.currentTarget.releasePointerCapture(event.pointerId);
              } catch {
                undefined;
              }
              endDrag();
            }}
            onPointerCancel={(event) => {
              try {
                event.currentTarget.releasePointerCapture(event.pointerId);
              } catch {
                undefined;
              }
              endDrag();
            }}
            className="group absolute top-0 -right-[13px] z-20 h-full w-6 cursor-col-resize touch-none"
          >
            <span
              className={`absolute top-1/2 left-1/2 h-10 w-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-[opacity,background-color] duration-150 ${
                dragging ? "bg-white/50 opacity-100" : "bg-white/35 opacity-0 group-hover:opacity-100"
              }`}
            />
          </div>
        </div>

        <main className="relative min-w-0 flex-1 scroll-smooth overflow-y-auto overscroll-contain rounded-2xl border border-white/[0.06] bg-[#08090b]/55 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[340px] overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(80%_90%_at_18%_0%,rgba(255,255,255,0.06)_0%,rgba(255,255,255,0)_64%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(8,9,11,0)_0%,rgba(8,9,11,0.6)_62%,#08090b_100%)]" />
          </div>

          <div className="relative px-8 pt-8 pb-12">
            <section>
              <p className="text-[10.5px] tracking-[0.24em] text-white/30 uppercase">
                {greeting()}
              </p>
              <h1 className="mt-2 font-coolvetica text-[46px] leading-[0.98] font-light tracking-[-0.015em] text-white">
                {name}
              </h1>
              <p className="mt-3 max-w-[440px] text-[12.5px] leading-relaxed text-white/40">
                Spotify and YouTube land here once connected.
              </p>
            </section>

            <div className="mt-8 flex max-w-[520px] items-start gap-4 rounded-2xl border border-dashed border-white/[0.1] bg-white/[0.015] p-6">
              <BrandMark className="size-11 flex-none rounded-[11px] opacity-90" />
              <div className="min-w-0">
                <div className="font-display text-[15px] font-semibold text-white/85">
                  Your home is ready
                </div>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-white/40">
                  Once Spotify or YouTube is connected, your mixes, shelves and recently played
                  will show up here.
                </p>
              </div>
            </div>
          </div>
        </main>

        <aside
          inert={!queueOpen}
          className={`absolute top-9 right-2.5 bottom-2.5 z-40 flex w-[310px] flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-[#08090b]/95 backdrop-blur-2xl transition-[transform,opacity] duration-[420ms] ease-lp ${
            queueOpen ? "translate-x-0 opacity-100" : "translate-x-[calc(100%+0.625rem)] opacity-0"
          }`}
        >
          <div className="flex h-14 flex-none items-center justify-between px-4">
            <div className="min-w-0">
              <div className="text-[10px] tracking-[0.2em] text-white/30 uppercase">Up next</div>
              <div className="truncate text-[13px] font-medium text-white/85">Queue</div>
            </div>
            <button
              type="button"
              onClick={() => setQueueOpen(false)}
              aria-label="Close queue"
              className={`${GHOST} size-8`}
            >
              <X size={14} />
            </button>
          </div>
          <div className="flex min-h-0 flex-1 flex-col items-center justify-center px-8 pb-10 text-center">
            <span className="grid size-11 place-items-center rounded-full border border-white/[0.07] bg-white/[0.03] text-white/30">
              <ListMusic size={17} strokeWidth={1.6} />
            </span>
            <p className="mt-3.5 text-[12.5px] leading-relaxed text-white/40">
              Nothing queued — songs you play will show up here.
            </p>
          </div>
        </aside>
      </div>

      <PlayerBar
        track={null}
        playing={false}
        progress={0}
        duration={0}
        queueOpen={queueOpen}
        onToggle={() => undefined}
        onNext={() => undefined}
        onPrev={() => undefined}
        onSeek={() => undefined}
        onToggleQueue={() => setQueueOpen((value) => !value)}
      />

      <div
        className="absolute inset-x-0 top-0 z-50 flex h-9 items-start justify-end"
        data-tauri-drag-region
      >
        <CaptionButtons />
      </div>
    </div>
  );
}
