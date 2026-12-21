/**
 * Frameless window buttons, top right: minimise, maximise / restore, close. Calls the Tauri window
 * API when inside the shell and does nothing in a plain browser, so `npm run dev` still renders.
 */
import { useEffect, useState } from "react";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { Copy, Minus, Square, X } from "lucide-react";
import { isTauri } from "../lib/tauri";

const BUTTON =
  "grid h-[34px] w-[46px] cursor-pointer place-items-center text-white/70 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white/[0.72]";

export function CaptionButtons() {
  const [maximized, setMaximized] = useState(false);

  useEffect(() => {
    if (!isTauri()) return;
    const win = getCurrentWindow();
    let alive = true;
    let unlisten: (() => void) | undefined;

    const sync = (): void => {
      win
        .isMaximized()
        .then((value) => {
          if (alive) setMaximized(value);
        })
        .catch(() => undefined);
    };

    sync();
    win
      .onResized(sync)
      .then((stop) => {
        if (alive) unlisten = stop;
        else stop();
      })
      .catch(() => undefined);

    return () => {
      alive = false;
      unlisten?.();
    };
  }, []);

  const minimize = (): void => {
    if (isTauri()) void getCurrentWindow().minimize();
  };

  const toggleMaximize = (): void => {
    if (isTauri()) void getCurrentWindow().toggleMaximize();
  };

  const close = (): void => {
    if (isTauri()) void getCurrentWindow().close();
  };

  return (
    <div className="flex items-start">
      <button
        type="button"
        className={`${BUTTON} hover:bg-white/[0.08] hover:text-white`}
        aria-label="Minimise"
        title="Minimise"
        onClick={minimize}
      >
        <Minus size={14} strokeWidth={1.4} aria-hidden />
      </button>
      <button
        type="button"
        className={`${BUTTON} hover:bg-white/[0.08] hover:text-white`}
        aria-label={maximized ? "Restore" : "Maximise"}
        title={maximized ? "Restore" : "Maximise"}
        onClick={toggleMaximize}
      >
        {maximized ? (
          <Copy size={13} strokeWidth={1.4} aria-hidden />
        ) : (
          <Square size={12.5} strokeWidth={1.4} aria-hidden />
        )}
      </button>
      <button
        type="button"
        className={`${BUTTON} hover:bg-[#e81123] hover:text-white`}
        aria-label="Close"
        title="Close"
        onClick={close}
      >
        <X size={16} strokeWidth={1.4} aria-hidden />
      </button>
    </div>
  );
}
