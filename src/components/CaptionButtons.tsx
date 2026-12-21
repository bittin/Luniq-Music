/**
 * Frameless window buttons, top right: minimise, maximise / restore, close. Calls the Tauri window
 * API when inside the shell and does nothing in a plain browser, so `npm run dev` still renders.
 */
import { useEffect, useState } from "react";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { Copy, Minus, Square, X } from "lucide-react";
import { isTauri } from "../lib/tauri";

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
      .then((fn) => {
        if (alive) unlisten = fn;
        else fn();
      })
      .catch(() => undefined);

    return () => {
      alive = false;
      unlisten?.();
    };
  }, []);

  const minimize = (): void => {
    if (!isTauri()) return;
    void getCurrentWindow().minimize().catch(() => undefined);
  };

  const toggleMaximize = (): void => {
    if (!isTauri()) return;
    void getCurrentWindow().toggleMaximize().catch(() => undefined);
  };

  const close = (): void => {
    if (!isTauri()) return;
    void getCurrentWindow().close().catch(() => undefined);
  };

  return (
    <div className="lp-caption">
      <button type="button" className="lp-caption-btn" aria-label="Minimize" title="Minimize" onClick={minimize}>
        <Minus size={15} strokeWidth={1.4} aria-hidden />
      </button>
      <button
        type="button"
        className="lp-caption-btn"
        aria-label={maximized ? "Restore down" : "Maximize"}
        title={maximized ? "Restore down" : "Maximize"}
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
        className="lp-caption-btn is-close"
        aria-label="Close"
        title="Close"
        onClick={close}
      >
        <X size={16} strokeWidth={1.4} aria-hidden />
      </button>
    </div>
  );
}
