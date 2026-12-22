import { useEffect, useState } from "react";
import type { Cover } from "../lib/covers";
import { BrandMark } from "./BrandMark";
import {
  Heart,
  ListMusic,
  Pause,
  Play,
  Repeat,
  Shuffle,
  SkipBack,
  SkipForward,
} from "./icons";

interface PlayerBarProps {
  track: Cover | null;
  playing: boolean;
  progress: number;
  duration: number;
  queueOpen: boolean;
  onToggle: () => void;
  onNext: () => void;
  onPrev: () => void;
  onSeek: (value: number) => void;
  onToggleQueue: () => void;
}

const GHOST =
  "grid place-items-center rounded-full text-white/40 transition-colors duration-150 hover:text-white disabled:pointer-events-none disabled:opacity-35";

function formatTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const rest = Math.floor(seconds % 60);
  return `${minutes}:${String(rest).padStart(2, "0")}`;
}

export function PlayerBar({
  track,
  playing,
  progress,
  duration,
  queueOpen,
  onToggle,
  onNext,
  onPrev,
  onSeek,
  onToggleQueue,
}: PlayerBarProps) {
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    setLiked(false);
  }, [track?.art]);

  const played = duration > 0 ? (progress / duration) * 100 : 0;
  const idle = !track;

  return (
    <footer className="relative z-40 flex h-[84px] flex-none items-center gap-4 border-t border-white/[0.07] bg-[#08090b] px-4">
      <div className="flex w-[248px] min-w-0 flex-none items-center gap-3">
        {track ? (
          <img
            src={track.art}
            alt=""
            draggable={false}
            className="size-[52px] flex-none rounded-[8px] object-cover shadow-[0_10px_26px_rgba(0,0,0,0.55)]"
          />
        ) : (
          <span className="grid size-[52px] flex-none place-items-center rounded-[8px] border border-white/[0.07] bg-white/[0.03]">
            <BrandMark className="size-7 rounded-[6px] opacity-50" />
          </span>
        )}
        <div className="min-w-0">
          <div className="truncate text-[12.5px] font-medium text-white/90">
            {track ? track.title : "Nothing playing"}
          </div>
          <div className="truncate text-[10.5px] text-white/35">
            {track ? track.artist : "Pick something from your library"}
          </div>
        </div>
        {track ? (
          <button
            type="button"
            onClick={() => setLiked((value) => !value)}
            aria-label={liked ? "Remove from liked" : "Add to liked"}
            aria-pressed={liked}
            className={`ml-1 grid size-7 flex-none place-items-center rounded-full transition-colors duration-150 ${
              liked ? "text-[#7ef2b0]" : "text-white/30 hover:text-white/70"
            }`}
          >
            <Heart size={14} strokeWidth={1.6} fill={liked ? "currentColor" : "none"} />
          </button>
        ) : null}
      </div>

      <div className="flex min-w-0 flex-1 flex-col items-center gap-1">
        <div className="flex items-center gap-1">
          <button type="button" aria-label="Shuffle" disabled={idle} className={`${GHOST} size-8`}>
            <Shuffle size={13} strokeWidth={1.7} />
          </button>
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous"
            disabled={idle}
            className={`${GHOST} size-8`}
          >
            <SkipBack size={14} fill="currentColor" stroke="none" />
          </button>
          <button
            type="button"
            onClick={onToggle}
            aria-label={playing ? "Pause" : "Play"}
            disabled={idle}
            className="mx-1 grid size-9 place-items-center rounded-full bg-white text-black transition-transform duration-150 hover:scale-[1.04] active:scale-95 disabled:pointer-events-none disabled:bg-white/20 disabled:text-white/40"
          >
            {playing ? (
              <Pause size={14} fill="currentColor" stroke="none" />
            ) : (
              <Play size={14} fill="currentColor" stroke="none" />
            )}
          </button>
          <button
            type="button"
            onClick={onNext}
            aria-label="Next"
            disabled={idle}
            className={`${GHOST} size-8`}
          >
            <SkipForward size={14} fill="currentColor" stroke="none" />
          </button>
          <button type="button" aria-label="Repeat" disabled={idle} className={`${GHOST} size-8`}>
            <Repeat size={13} strokeWidth={1.7} />
          </button>
        </div>

        <div className="flex w-full max-w-[520px] items-center gap-2">
          <span className="w-8 flex-none text-right text-[10px] tabular-nums text-white/30">
            {formatTime(progress)}
          </span>
          <input
            type="range"
            min={0}
            max={Math.max(1, duration)}
            value={progress}
            disabled={idle}
            onChange={(event) => onSeek(Number(event.target.value))}
            aria-label="Seek"
            style={{
              background: `linear-gradient(to right, rgba(255,255,255,0.82) ${played}%, rgba(255,255,255,0.14) ${played}%)`,
            }}
            className="h-[3px] min-w-0 flex-1 cursor-pointer appearance-none rounded-full outline-none disabled:cursor-default disabled:opacity-50 [&::-webkit-slider-thumb]:size-2.5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-[0_0_0_3px_rgba(0,0,0,0.35)]"
          />
          <span className="w-8 flex-none text-[10px] tabular-nums text-white/30">
            {formatTime(duration)}
          </span>
        </div>
      </div>

      <div className="flex w-[248px] flex-none items-center justify-end gap-1.5">
        <button
          type="button"
          onClick={onToggleQueue}
          aria-label="Queue"
          title="Queue"
          aria-pressed={queueOpen}
          className={`grid size-8 place-items-center rounded-full transition-colors duration-150 ${
            queueOpen ? "bg-white/10 text-white" : "text-white/40 hover:text-white"
          }`}
        >
          <ListMusic size={14} strokeWidth={1.7} />
        </button>
      </div>
    </footer>
  );
}
