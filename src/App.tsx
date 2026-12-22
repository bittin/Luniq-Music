import { useCallback, useRef, useState } from "react";
import type { Cover } from "./lib/covers";
import { HomeView } from "./views/HomeView";
import { LoginView } from "./views/LoginView";

type Phase = "login" | "leaving" | "home";

interface Session {
  name: string;
  cover: Cover;
}

const FADE_OUT_MS = 420;

export default function App() {
  const [phase, setPhase] = useState<Phase>("login");
  const [session, setSession] = useState<Session | null>(null);
  const timer = useRef<number | null>(null);

  const enter = useCallback((name: string, cover: Cover) => {
    setSession({ name, cover });
    setPhase("leaving");
    timer.current = window.setTimeout(() => setPhase("home"), FADE_OUT_MS);
  }, []);

  const signOut = useCallback(() => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    setSession(null);
    setPhase("login");
  }, []);

  return (
    <>
      {phase !== "home" ? (
        <LoginView onContinue={enter} leaving={phase === "leaving"} />
      ) : null}
      {phase === "home" && session ? (
        <HomeView name={session.name} initialCover={session.cover} onSignOut={signOut} />
      ) : null}
    </>
  );
}
