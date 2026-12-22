import { invoke } from "@tauri-apps/api/core";
import { isTauri } from "./tauri";

const FALLBACK_KEY = "koe.displayName";

export async function loadDisplayName(): Promise<string | null> {
  if (isTauri()) {
    try {
      const name = await invoke<string | null>("get_display_name");
      return name && name.trim().length > 0 ? name : null;
    } catch {
      return null;
    }
  }
  const stored = window.localStorage.getItem(FALLBACK_KEY);
  return stored && stored.trim().length > 0 ? stored : null;
}

export async function saveDisplayName(name: string): Promise<string> {
  if (isTauri()) {
    return invoke<string>("set_display_name", { name });
  }
  window.localStorage.setItem(FALLBACK_KEY, name);
  return name;
}

export async function clearDisplayName(): Promise<void> {
  if (isTauri()) {
    await invoke("clear_display_name");
    return;
  }
  window.localStorage.removeItem(FALLBACK_KEY);
}
