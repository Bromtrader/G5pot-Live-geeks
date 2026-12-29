"use client";
import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import type { Episode } from "@/lib/types";

interface PlayerState {
  current: Episode | null;
  isPlaying: boolean;
  isExpanded: boolean;
  volume: number;
  muted: boolean;
  play: (ep: Episode) => void;
  togglePlay: () => void;
  toggleExpanded: () => void;
  setExpanded: (v: boolean) => void;
  setVolume: (v: number) => void;
  toggleMute: () => void;
  close: () => void;
}

const Ctx = createContext<PlayerState>({
  current: null,
  isPlaying: false,
  isExpanded: false,
  volume: 80,
  muted: false,
  play: () => {},
  togglePlay: () => {},
  toggleExpanded: () => {},
  setExpanded: () => {},
  setVolume: () => {},
  toggleMute: () => {},
  close: () => {},
});

export const usePlayer = () => useContext(Ctx);

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [current, setCurrent] = useState<Episode | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [volume, setVolumeState] = useState(80);
  const [muted, setMuted] = useState(false);

  const play = useCallback((ep: Episode) => {
    setCurrent(ep);
    setIsPlaying(!ep.placeholder);
  }, []);

  const togglePlay = useCallback(() => {
    setIsPlaying((p) => !p);
  }, []);

  const toggleExpanded = useCallback(() => {
    setIsExpanded((v) => !v);
  }, []);

  const setVolume = useCallback((v: number) => {
    const clamped = Math.max(0, Math.min(100, v));
    setVolumeState(clamped);
    if (clamped > 0) setMuted(false);
  }, []);

  const toggleMute = useCallback(() => {
    setMuted((m) => !m);
  }, []);

  const close = useCallback(() => {
    setCurrent(null);
    setIsPlaying(false);
    setIsExpanded(false);
  }, []);

  return (
    <Ctx.Provider
      value={{
        current,
        isPlaying,
        isExpanded,
        volume,
        muted,
        play,
        togglePlay,
        toggleExpanded,
        setExpanded: setIsExpanded,
        setVolume,
        toggleMute,
        close,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}
