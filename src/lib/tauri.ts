/** True inside the Tauri shell; false in a plain browser (`npm run dev` in Chrome, previews, tests). */
export function isTauri(): boolean {
  return typeof window !== "undefined" && "__TAURI_INTERNALS__" in window;
}
