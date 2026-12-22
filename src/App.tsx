import { useCallback, useEffect, useRef, useState } from "react";
import { SplashScreen } from "./components/SplashScreen";
import { COVERS, type Cover } from "./lib/covers";
import { clearDisplayName, loadDisplayName, saveDisplayName } from "./lib/profile";
import { HomeView } from "./views/HomeView";
import { LoginView } from "./views/LoginView";

type Phase = "splash" | "splashOut" | "login" | "leaving" | "home";

interface Session {
  name: string;
  cover: Cover;
}

const FADE_OUT_MS = 420;
const SPLASH_MS = 1900;
const SPLASH_OUT_MS = 560;

export default function App() {
  const [phase, setPhase] = useState<Phase>("splash");
  const [session, setSession] = useState<Session | null>(null);
  const timer = useRef<number | null>(null);

  const clearTimer = useCallback(() => {
    if (timer.current !== null) {
      window.clearTimeout(timer.current);
      timer.current = null;
    }
  }, []);

  const reveal = useCallback((to: "home" | "login", wait: number) => {
    timer.current = window.setTimeout(() => {
      if (to === "login") {
        setPhase("login");
        return;
      }
      setPhase("splashOut");
      timer.current = window.setTimeout(() => setPhase("home"), SPLASH_OUT_MS);
    }, wait);
  }, []);

  useEffect(() => {
    let alive = true;
    const started = performance.now();
    loadDisplayName().then((stored) => {
      if (!alive) return;
      const wait = Math.max(0, SPLASH_MS - (performance.now() - started));
      if (stored) {
        setSession({ name: stored, cover: COVERS[0] });
        reveal("home", wait);
      } else {
        reveal("login", wait);
      }
    });
    return () => {
      alive = false;
      clearTimer();
    };
  }, [reveal, clearTimer]);

  const enter = useCallback(
    async (name: string, cover: Cover) => {
      const saved = await saveDisplayName(name).catch(() => name);
      setSession({ name: saved, cover });
      setPhase("leaving");
      timer.current = window.setTimeout(() => {
        setPhase("splash");
        reveal("home", SPLASH_MS);
      }, FADE_OUT_MS);
    },
    [reveal],
  );

  const signOut = useCallback(async () => {
    clearTimer();
    await clearDisplayName().catch(() => undefined);
    setSession(null);
    setPhase("login");
  }, [clearTimer]);

  return (
    <>
      {phase === "login" || phase === "leaving" ? (
        <div className="h-dvh animate-koe-in">
          <LoginView onContinue={enter} leaving={phase === "leaving"} />
        </div>
      ) : null}
      {(phase === "splashOut" || phase === "home") && session ? (
        <HomeView name={session.name} initialCover={session.cover} onSignOut={signOut} />
      ) : null}
      {phase === "splash" || phase === "splashOut" ? (
        <SplashScreen leaving={phase === "splashOut"} />
      ) : null}
    </>
  );
}
