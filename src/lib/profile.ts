import { invoke } from "@tauri-apps/api/core";
import { isTauri } from "./tauri";

const FALLBACK_KEY = "koe.displayName";

export async function loadDisplayName(): Promise<string | null> {
  const name = isTauri()
    ? await invoke<string | null>("get_display_name").catch(() => null)
    : window.localStorage.getItem(FALLBACK_KEY);
  return name && name.trim().length > 0 ? name : null;
}

export async function saveDisplayName(name: string): Promise<string> {
  if (isTauri()) return invoke<string>("set_display_name", { name });
  window.localStorage.setItem(FALLBACK_KEY, name);
  return name;
}

export async function clearDisplayName(): Promise<void> {
  if (isTauri()) return invoke("clear_display_name");
  window.localStorage.removeItem(FALLBACK_KEY);
}
