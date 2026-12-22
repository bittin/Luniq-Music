import { useCallback, useEffect, useRef, useState } from "react";
import { COVERS, type Cover } from "./lib/covers";
import { clearDisplayName, loadDisplayName, saveDisplayName } from "./lib/profile";
import { HomeView } from "./views/HomeView";
import { LoginView } from "./views/LoginView";

type Phase = "loading" | "login" | "leaving" | "home";

interface Session {
  name: string;
  cover: Cover;
}

const FADE_OUT_MS = 420;

export default function App() {
  const [phase, setPhase] = useState<Phase>("loading");
  const [session, setSession] = useState<Session | null>(null);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    let alive = true;
    loadDisplayName().then((stored) => {
      if (!alive) return;
      if (stored) {
        setSession({ name: stored, cover: COVERS[0] });
        setPhase("home");
      } else {
        setPhase("login");
      }
    });
    return () => {
      alive = false;
    };
  }, []);

  const enter = useCallback(async (name: string, cover: Cover) => {
    const saved = await saveDisplayName(name).catch(() => name);
    setSession({ name: saved, cover });
    setPhase("leaving");
    timer.current = window.setTimeout(() => setPhase("home"), FADE_OUT_MS);
  }, []);

  const signOut = useCallback(async () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    await clearDisplayName().catch(() => undefined);
    setSession(null);
    setPhase("login");
  }, []);

  return (
    <>
      {phase !== "home" && phase !== "loading" ? (
        <LoginView onContinue={enter} leaving={phase === "leaving"} />
      ) : null}
      {phase === "home" && session ? (
        <HomeView name={session.name} initialCover={session.cover} onSignOut={signOut} />
      ) : null}
      {phase === "loading" ? <div className="h-dvh bg-base" /> : null}
    </>
  );
}
