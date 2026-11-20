"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

interface ExperienceValue {
  /** Whether the cinematic intro has been seen/dismissed this session+. */
  introDone: boolean;
  completeIntro: () => void;
  replayIntro: () => void;
  /** Set of discovery ids the visitor has found. */
  found: Set<string>;
  discover: (id: string) => void;
  hydrated: boolean;
}

const Ctx = createContext<ExperienceValue | null>(null);

const LS_INTRO = "chronicles.intro.done";
const LS_FOUND = "chronicles.discoveries";

export function ExperienceProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [introDone, setIntroDone] = useState(false);
  const [found, setFound] = useState<Set<string>>(new Set());
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      setIntroDone(localStorage.getItem(LS_INTRO) === "true");
      const raw = localStorage.getItem(LS_FOUND);
      if (raw) setFound(new Set(JSON.parse(raw) as string[]));
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  const completeIntro = useCallback(() => {
    setIntroDone(true);
    try {
      localStorage.setItem(LS_INTRO, "true");
    } catch {
      /* ignore */
    }
  }, []);

  const replayIntro = useCallback(() => {
    setIntroDone(false);
    try {
      localStorage.setItem(LS_INTRO, "false");
    } catch {
      /* ignore */
    }
  }, []);

  const discover = useCallback((id: string) => {
    setFound((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      try {
        localStorage.setItem(LS_FOUND, JSON.stringify([...next]));
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ introDone, completeIntro, replayIntro, found, discover, hydrated }),
    [introDone, completeIntro, replayIntro, found, discover, hydrated],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useExperience(): ExperienceValue {
  const ctx = useContext(Ctx);
  if (!ctx)
    throw new Error("useExperience must be used within ExperienceProvider");
  return ctx;
}
