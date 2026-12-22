import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { BrandMark } from "../components/BrandMark";
import { CaptionButtons } from "../components/CaptionButtons";
import { PlayerBar } from "../components/PlayerBar";
import {
  Home as HomeIcon,
  Library as LibraryIcon,
  ListMusic,
  LogOut,
  Pause,
  Play,
  Search as SearchIcon,
  X,
} from "../components/icons";
import { COVERS, type Cover } from "../lib/covers";
import { MIX, PLAYLISTS, type Playlist } from "../lib/library";

interface HomeViewProps {
  name: string;
  initialCover: Cover;
  onSignOut: () => void;
}

const NAV = [
  { id: "home", label: "Home", Icon: HomeIcon },
  { id: "search", label: "Search", Icon: SearchIcon },
  { id: "library", label: "Library", Icon: LibraryIcon },
] as const;

const GHOST =
  "grid place-items-center rounded-full text-white/40 transition-colors duration-150 hover:text-white";

function greeting(): string {
  const hour = new Date().getHours();
  if (hour < 5) return "Still up";
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

function TrackCard({ cover, onPlay }: { cover: Cover; onPlay: () => void }) {
  return (
    <button type="button" onClick={onPlay} className="group w-full text-left">
      <div className="relative aspect-square overflow-hidden rounded-[12px] bg-white/[0.04]">
        <img
          src={cover.art}
          alt={`${cover.title} — ${cover.artist}`}
          draggable={false}
          className="size-full object-cover transition-transform duration-500 ease-lp group-hover:scale-[1.045]"
        />
        <span className="absolute right-2 bottom-2 grid size-8 translate-y-1.5 place-items-center rounded-full bg-white text-black opacity-0 shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition duration-200 ease-lp group-hover:translate-y-0 group-hover:opacity-100">
          <Play size={12} fill="currentColor" stroke="none" />
        </span>
      </div>
      <div className="mt-2.5 truncate text-[12.5px] font-medium text-white/85 group-hover:text-white">
        {cover.title}
      </div>
      <div className="mt-0.5 truncate text-[11px] text-white/35">{cover.artist}</div>
    </button>
  );
}

function PlaylistCard({ playlist, onPlay }: { playlist: Playlist; onPlay: () => void }) {
  return (
    <button type="button" onClick={onPlay} className="group w-full text-left">
      <div className="relative aspect-square overflow-hidden rounded-[12px] bg-white/[0.04]">
        <div className="grid size-full grid-cols-2 grid-rows-2 gap-px">
          {playlist.covers.slice(0, 4).map((cover) => (
            <img
              key={cover.art}
              src={cover.art}
              alt=""
              draggable={false}
              className="size-full object-cover transition-transform duration-500 ease-lp group-hover:scale-[1.03]"
            />
          ))}
        </div>
        <span className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.5),transparent_60%)]" />
        <span className="absolute right-2.5 bottom-2.5 grid size-8 translate-y-1.5 place-items-center rounded-full bg-white text-black opacity-0 transition duration-200 ease-lp group-hover:translate-y-0 group-hover:opacity-100">
          <Play size={12} fill="currentColor" stroke="none" />
        </span>
      </div>
      <div className="mt-2.5 truncate text-[12.5px] font-medium text-white/85 group-hover:text-white">
        {playlist.name}
      </div>
      <div className="mt-0.5 truncate text-[11px] text-white/35">{playlist.note}</div>
    </button>
  );
}

function Section({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <section className="mt-9">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="font-display text-[17px] font-semibold tracking-[-0.01em] text-white">{title}</h2>
        {hint ? <span className="flex-none text-[10.5px] text-white/30">{hint}</span> : null}
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export function HomeView({ name, initialCover, onSignOut }: HomeViewProps) {
  const start = Math.max(
    0,
    COVERS.findIndex((cover) => cover.art === initialCover.art),
  );
  const [trackIndex, setTrackIndex] = useState(start);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [search, setSearch] = useState("");
  const [queueOpen, setQueueOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const mainRef = useRef<HTMLElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const libraryRef = useRef<HTMLDivElement>(null);

  const track = COVERS[trackIndex];
  const duration = 168 + ((trackIndex * 37) % 96);

  const playTrack = useCallback((index: number) => {
    setTrackIndex(index);
    setProgress(0);
    setPlaying(true);
  }, []);

  const next = useCallback(() => {
    setTrackIndex((index) => (index + 1) % COVERS.length);
    setProgress(0);
  }, []);

  const prev = useCallback(() => {
    setTrackIndex((index) => (index - 1 + COVERS.length) % COVERS.length);
    setProgress(0);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setProgress((value) => Math.min(value + 1, duration));
    }, 1000);
    return () => window.clearInterval(id);
  }, [playing, duration]);

  useEffect(() => {
    if (progress < duration) return;
    next();
  }, [progress, duration, next]);

  const query = search.trim().toLowerCase();
  const results = useMemo(
    () =>
      query
        ? COVERS.filter(
            (cover) =>
              cover.title.toLowerCase().includes(query) || cover.artist.toLowerCase().includes(query),
          )
        : [],
    [query],
  );

  const jumpBackIn = useMemo(() => COVERS.slice(12, 22), []);

  const goHome = (): void => {
    mainRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goSearch = (): void => {
    mainRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    searchRef.current?.focus();
  };

  const goLibrary = (): void => {
    libraryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const onNav = (id: string): void => {
    if (id === "home") goHome();
    else if (id === "search") goSearch();
    else goLibrary();
  };

  const initial = name.trim().charAt(0).toUpperCase() || "K";

  return (
    <div
      className="relative flex h-dvh animate-koe-home select-none flex-col overflow-hidden bg-base text-white motion-reduce:animate-none"
      data-koe-root
    >
      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        <aside className="flex w-[236px] flex-none flex-col border-r border-white/[0.06] bg-[#07080a]">
          <div className="flex h-16 flex-none items-center gap-2.5 px-5" data-tauri-drag-region>
            <BrandMark className="size-[30px] rounded-[8px]" data-tauri-drag-region />
            <span
              className="font-display text-[19px] leading-none font-bold tracking-[-0.02em]"
              data-tauri-drag-region
            >
              Koe
            </span>
          </div>

          <nav className="flex flex-col gap-0.5 px-3">
            {NAV.map(({ id, label, Icon }, index) => (
              <button
                key={id}
                type="button"
                onClick={() => onNav(id)}
                className={`flex h-9 items-center gap-2.5 rounded-[9px] px-2.5 text-[12.5px] transition-colors duration-150 ${
                  index === 0
                    ? "bg-white/[0.07] text-white"
                    : "text-white/50 hover:bg-white/[0.04] hover:text-white/85"
                }`}
              >
                <Icon size={15} strokeWidth={1.6} />
                {label}
              </button>
            ))}
          </nav>

          <div className="mt-7 min-h-0 flex-1 overflow-y-auto px-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="flex items-center justify-between px-2 pb-2">
              <span className="text-[10px] tracking-[0.18em] text-white/25 uppercase">Playlists</span>
              <span className="text-[10px] text-white/20">{PLAYLISTS.length}</span>
            </div>
            <div className="flex flex-col gap-0.5">
              {PLAYLISTS.map((playlist) => (
                <button
                  key={playlist.id}
                  type="button"
                  onClick={() => playTrack(Math.max(0, COVERS.indexOf(playlist.covers[0])))}
                  className="group flex items-center gap-2.5 rounded-[9px] px-2 py-1.5 text-left transition-colors duration-150 hover:bg-white/[0.04]"
                >
                  <img
                    src={playlist.covers[0].art}
                    alt=""
                    draggable={false}
                    className="size-7 flex-none rounded-[5px] object-cover"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[12px] text-white/65 group-hover:text-white">
                      {playlist.name}
                    </span>
                    <span className="block truncate text-[10px] text-white/25">{playlist.note}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex-none border-t border-white/[0.06] p-3">
            <div className="flex items-center gap-2.5 rounded-[10px] px-1.5 py-1.5">
              <span className="grid size-8 flex-none place-items-center rounded-full bg-white/[0.08] text-[12px] font-semibold text-white/80">
                {initial}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[12.5px] font-medium text-white/90">{name}</span>
                <span className="block text-[10px] text-white/30">Local profile</span>
              </span>
              <button
                type="button"
                onClick={onSignOut}
                aria-label="Sign out"
                title="Sign out"
                className="grid size-7 flex-none place-items-center rounded-full text-white/35 transition-colors duration-150 hover:bg-white/[0.06] hover:text-white"
              >
                <LogOut size={13} strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </aside>

        <main
          ref={mainRef}
          onScroll={(event) => setScrolled(event.currentTarget.scrollTop > 16)}
          className="relative min-w-0 flex-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[440px] overflow-hidden">
            <img
              key={track.art}
              src={track.art}
              alt=""
              draggable={false}
              className="size-full animate-fade object-cover opacity-[0.22] blur-[90px] saturate-150"
            />
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(6,7,8,0.25)_0%,rgba(6,7,8,0.86)_58%,#060708_100%)]" />
          </div>

          <div
            className={`sticky top-0 z-30 flex h-16 items-center gap-4 border-b pr-[150px] pl-8 transition-colors duration-200 ${
              scrolled ? "border-white/[0.06] bg-[#060708]/85 backdrop-blur-xl" : "border-transparent"
            }`}
            data-tauri-drag-region
          >
            <div className="relative flex h-9 w-[300px] max-w-full items-center gap-2 rounded-full border border-white/[0.08] bg-black/25 px-3.5 backdrop-blur-md">
              <SearchIcon size={14} strokeWidth={1.7} className="flex-none text-white/30" />
              <input
                ref={searchRef}
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search songs or artists"
                aria-label="Search songs or artists"
                className="w-full bg-transparent text-[12.5px] text-white outline-none placeholder:text-white/25"
              />
              {search.length > 0 ? (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="grid size-4 flex-none place-items-center rounded-full text-white/35 hover:text-white"
                >
                  <X size={11} strokeWidth={2} />
                </button>
              ) : null}
            </div>
          </div>

          <div className="relative px-8 pt-1 pb-12">
            <section>
              <p className="text-[10.5px] tracking-[0.24em] text-white/30 uppercase">{greeting()}</p>
              <h1 className="mt-2 font-coolvetica text-[46px] leading-[0.98] font-light tracking-[-0.015em] text-white">
                {name}
              </h1>
              <p className="mt-3 max-w-[440px] text-[12.5px] leading-relaxed text-white/40">
                {query
                  ? `${results.length} ${results.length === 1 ? "match" : "matches"} for “${search.trim()}”`
                  : `${COVERS.length} tracks in your library. Spotify and YouTube land here once connected.`}
              </p>
            </section>

            {query ? (
              <Section title="Results" hint={`${results.length} found`}>
                {results.length === 0 ? (
                  <p className="text-[12.5px] text-white/35">Nothing in the library matches that.</p>
                ) : (
                  <div className="grid grid-cols-[repeat(auto-fill,minmax(132px,1fr))] gap-x-3 gap-y-5">
                    {results.map((cover) => (
                      <TrackCard
                        key={cover.art}
                        cover={cover}
                        onPlay={() => playTrack(COVERS.indexOf(cover))}
                      />
                    ))}
                  </div>
                )}
              </Section>
            ) : (
              <>
                <div className="mt-7 grid gap-3 lg:grid-cols-[1.4fr_1fr]">
                  <div className="relative overflow-hidden rounded-[18px] border border-white/[0.07] bg-white/[0.025] p-4">
                    <div className="pointer-events-none absolute inset-0 overflow-hidden">
                      <img
                        src={track.art}
                        alt=""
                        className="absolute -top-1/2 left-1/4 size-[420px] rounded-full object-cover opacity-20 blur-[80px]"
                      />
                    </div>
                    <div className="relative flex items-center gap-4">
                      <img
                        src={track.art}
                        alt={`${track.title} cover`}
                        draggable={false}
                        className="size-[128px] flex-none rounded-[11px] object-cover shadow-[0_18px_50px_-18px_rgba(0,0,0,0.85)] xl:size-[144px]"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-[9.5px] tracking-[0.2em] text-white/35 uppercase">
                          <span className="size-1 rounded-full bg-[#7ef2b0]" />
                          On repeat
                        </div>
                        <div className="mt-2 truncate font-display text-[22px] leading-tight font-semibold tracking-[-0.01em]">
                          {track.title}
                        </div>
                        <div className="truncate text-[12px] text-white/40">{track.artist}</div>
                        <button
                          type="button"
                          onClick={() => setPlaying((value) => !value)}
                          className="mt-4 flex h-9 items-center gap-2 rounded-full bg-white pr-4 pl-3.5 text-[11.5px] font-semibold text-black transition-colors duration-150 hover:bg-white/90 active:scale-[0.98]"
                        >
                          {playing ? (
                            <Pause size={12} fill="currentColor" stroke="none" />
                          ) : (
                            <Play size={12} fill="currentColor" stroke="none" />
                          )}
                          {playing ? "Pause" : "Play"}
                        </button>
                      </div>
                      <div className="ml-auto hidden h-14 flex-none items-end gap-[3px] lg:flex" aria-hidden>
                        {Array.from({ length: 12 }, (_, bar) => (
                          <span
                            key={bar}
                            className={`h-full w-[3px] origin-bottom rounded-full bg-white/25 ${
                              playing ? "animate-koe-eq" : "scale-y-[0.3]"
                            }`}
                            style={{
                              animationDelay: `${bar * 90}ms`,
                              animationDuration: `${900 + (bar % 4) * 160}ms`,
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="relative overflow-hidden rounded-[18px] border border-white/[0.07] bg-white/[0.025] p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-[9.5px] tracking-[0.2em] text-white/35 uppercase">Koe mix</div>
                        <div className="mt-1.5 truncate font-display text-[17px] font-semibold">
                          {MIX.name}
                        </div>
                        <div className="truncate text-[11px] text-white/35">{MIX.note}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => playTrack(Math.max(0, COVERS.indexOf(MIX.covers[0])))}
                        aria-label={`Play ${MIX.name}`}
                        className="grid size-9 flex-none place-items-center rounded-full bg-white text-black transition-transform duration-150 hover:scale-[1.04] active:scale-95"
                      >
                        <Play size={13} fill="currentColor" stroke="none" />
                      </button>
                    </div>
                    <div className="mt-4 grid grid-cols-4 gap-1.5">
                      {MIX.covers.map((cover) => (
                        <img
                          key={cover.art}
                          src={cover.art}
                          alt=""
                          draggable={false}
                          className="aspect-square w-full rounded-[7px] object-cover"
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <Section title="Jump back in" hint="Picked from your last session">
                  <div className="grid auto-cols-[148px] grid-flow-col gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {jumpBackIn.map((cover) => (
                      <TrackCard
                        key={cover.art}
                        cover={cover}
                        onPlay={() => playTrack(COVERS.indexOf(cover))}
                      />
                    ))}
                  </div>
                </Section>

                <Section title="Made for you" hint="Eight playlists, zero skips">
                  <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-x-3 gap-y-5">
                    {PLAYLISTS.map((playlist) => (
                      <PlaylistCard
                        key={playlist.id}
                        playlist={playlist}
                        onPlay={() => playTrack(Math.max(0, COVERS.indexOf(playlist.covers[0])))}
                      />
                    ))}
                  </div>
                </Section>

                <div ref={libraryRef} className="scroll-mt-20">
                  <Section title="Recently added" hint="The whole library">
                    <div className="grid grid-cols-[repeat(auto-fill,minmax(132px,1fr))] gap-x-3 gap-y-5">
                      {COVERS.map((cover) => (
                        <TrackCard
                          key={cover.art}
                          cover={cover}
                          onPlay={() => playTrack(COVERS.indexOf(cover))}
                        />
                      ))}
                    </div>
                  </Section>
                </div>
              </>
            )}
          </div>
        </main>

        <aside
          inert={!queueOpen}
          className={`absolute inset-y-0 right-0 z-40 flex w-[310px] flex-col border-l border-white/[0.07] bg-[#08090b]/95 pt-12 backdrop-blur-2xl transition-transform duration-[420ms] ease-lp ${
            queueOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex h-14 flex-none items-center justify-between px-4">
            <div className="min-w-0">
              <div className="text-[10px] tracking-[0.2em] text-white/30 uppercase">Up next</div>
              <div className="truncate text-[13px] font-medium text-white/85">From your library</div>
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
          <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {Array.from({ length: 12 }, (_, offset) => COVERS[(trackIndex + offset + 1) % COVERS.length]).map(
              (cover, index) => (
                <button
                  key={`${cover.art}-${index}`}
                  type="button"
                  onClick={() => playTrack(COVERS.indexOf(cover))}
                  className="flex w-full items-center gap-2.5 rounded-[9px] px-2 py-1.5 text-left transition-colors duration-150 hover:bg-white/[0.04]"
                >
                  <span className="w-4 flex-none text-[10px] tabular-nums text-white/25">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <img
                    src={cover.art}
                    alt=""
                    draggable={false}
                    className="size-8 flex-none rounded-[5px] object-cover"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[11.5px] text-white/80">{cover.title}</span>
                    <span className="block truncate text-[10px] text-white/30">{cover.artist}</span>
                  </span>
                </button>
              ),
            )}
          </div>
          <div className="flex flex-none items-center gap-2 border-t border-white/[0.06] px-4 py-3 text-[10.5px] text-white/30">
            <ListMusic size={13} strokeWidth={1.6} />
            {COVERS.length - 1} more tracks
          </div>
        </aside>
      </div>

      <PlayerBar
        track={track}
        playing={playing}
        progress={progress}
        duration={duration}
        queueOpen={queueOpen}
        onToggle={() => setPlaying((value) => !value)}
        onNext={next}
        onPrev={prev}
        onSeek={setProgress}
        onToggleQueue={() => setQueueOpen((value) => !value)}
      />

      <div className="absolute top-0 right-0 z-50 flex h-12 items-start" data-tauri-drag-region>
        <CaptionButtons />
      </div>
    </div>
  );
}
