import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { SCRAPBOOK_DATA, ScrapbookConfig } from '../config/scrapbookData';

export const BACKGROUND_AUDIO_SRC = '/assets/aistudio/nastelbom-soft-piano-638589_122c87d0.mp3';
const DEFAULT_BG_VOLUME = 0.18;

interface ScrapbookContextValue {
  data: ScrapbookConfig;
  redeemedIds: string[];
  toggleRedeem: (id: string) => void;
  bgPlaying: boolean;
  bgMuted: boolean;
  bgVolume: number;
  bgSessionId: number;
  bgAudioError: boolean;
  startBackgroundMusic: (onlyIfUntouched?: boolean) => Promise<void>;
  pauseBackgroundMusic: (immediate?: boolean) => void;
  toggleBackgroundMusic: () => Promise<void>;
  toggleBackgroundMute: () => void;
  setBackgroundVolume: (vol: number) => void;
}

const ScrapbookContext = createContext<ScrapbookContextValue | null>(null);

export function ScrapbookProvider({ children }: { children: React.ReactNode }) {
  const [redeemedIds, setRedeemedIds] = useState<string[]>([]);
  const [bgPlaying, setBgPlaying] = useState(false);
  const [bgMuted, setBgMuted] = useState(false);
  const [bgVolume, setBgVolumeState] = useState(DEFAULT_BG_VOLUME);
  const [bgSessionId, setBgSessionId] = useState(0);
  const [bgAudioError, setBgAudioError] = useState(false);

  const bgAudioRef = useRef<HTMLAudioElement | null>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const userTouchedMusicRef = useRef(false);
  const bgVolumeRef = useRef(DEFAULT_BG_VOLUME);
  const bgMutedRef = useRef(false);

  useEffect(() => {
    bgVolumeRef.current = bgVolume;
  }, [bgVolume]);

  useEffect(() => {
    bgMutedRef.current = bgMuted;
  }, [bgMuted]);

  const clearFadeTimer = useCallback(() => {
    if (fadeTimerRef.current !== null) {
      window.clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearFadeTimer();
  }, [clearFadeTimer]);

  const fadeTo = useCallback(
    (targetVolume: number, durationMs: number, onComplete?: () => void) => {
      const audio = bgAudioRef.current;
      clearFadeTimer();
      if (!audio) {
        onComplete?.();
        return;
      }

      const startVolume = audio.volume;
      const steps = Math.max(1, Math.round(durationMs / 40));
      let currentStep = 0;

      fadeTimerRef.current = window.setInterval(() => {
        currentStep += 1;
        const progress = Math.min(1, currentStep / steps);
        const nextVol = startVolume + (targetVolume - startVolume) * progress;
        audio.volume = Math.max(0, Math.min(1, nextVol));

        if (progress >= 1) {
          clearFadeTimer();
          onComplete?.();
        }
      }, 40);
    },
    [clearFadeTimer]
  );

  const startBackgroundMusic = useCallback(
    async (onlyIfUntouched = false) => {
      if (onlyIfUntouched && userTouchedMusicRef.current) return;
      const audio = bgAudioRef.current;
      if (!audio) return;

      clearFadeTimer();
      audio.muted = bgMutedRef.current;
      const targetVol = bgMutedRef.current ? 0 : bgVolumeRef.current;

      if (audio.paused) {
        audio.volume = 0;
        try {
          await audio.play();
          setBgAudioError(false);
          setBgPlaying(true);
          setBgSessionId((prev) => prev + 1);
          fadeTo(targetVol, 640);
        } catch {
          setBgPlaying(false);
        }
      } else {
        setBgPlaying(true);
        fadeTo(targetVol, 400);
      }
    },
    [clearFadeTimer, fadeTo]
  );

  const pauseBackgroundMusic = useCallback(
    (immediate = false) => {
      const audio = bgAudioRef.current;
      setBgPlaying(false);
      if (!audio || audio.paused) {
        clearFadeTimer();
        return;
      }

      if (immediate) {
        clearFadeTimer();
        audio.pause();
        return;
      }

      fadeTo(0, 400, () => {
        audio.pause();
      });
    },
    [clearFadeTimer, fadeTo]
  );

  const toggleBackgroundMusic = useCallback(async () => {
    userTouchedMusicRef.current = true;
    const audio = bgAudioRef.current;
    if (bgPlaying || (audio && !audio.paused)) {
      pauseBackgroundMusic(false);
    } else {
      await startBackgroundMusic(false);
    }
  }, [bgPlaying, pauseBackgroundMusic, startBackgroundMusic]);

  const toggleBackgroundMute = useCallback(() => {
    userTouchedMusicRef.current = true;
    const nextMuted = !bgMutedRef.current;
    setBgMuted(nextMuted);
    bgMutedRef.current = nextMuted;

    const audio = bgAudioRef.current;
    if (audio) {
      clearFadeTimer();
      audio.muted = nextMuted;
      audio.volume = nextMuted ? 0 : bgVolumeRef.current;
    }
  }, [clearFadeTimer]);

  const setBackgroundVolume = useCallback(
    (vol: number) => {
      userTouchedMusicRef.current = true;
      const clamped = Math.max(0, Math.min(1, vol));
      setBgVolumeState(clamped);
      bgVolumeRef.current = clamped;

      const audio = bgAudioRef.current;
      if (clamped > 0 && bgMutedRef.current) {
        setBgMuted(false);
        bgMutedRef.current = false;
        if (audio) audio.muted = false;
      }

      if (audio) {
        clearFadeTimer();
        audio.volume = clamped;
      }
    },
    [clearFadeTimer]
  );

  const toggleRedeem = (id: string) => {
    setRedeemedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  return (
    <ScrapbookContext.Provider
      value={{
        data: SCRAPBOOK_DATA,
        redeemedIds,
        toggleRedeem,
        bgPlaying,
        bgMuted,
        bgVolume,
        bgSessionId,
        bgAudioError,
        startBackgroundMusic,
        pauseBackgroundMusic,
        toggleBackgroundMusic,
        toggleBackgroundMute,
        setBackgroundVolume,
      }}
    >
      {/* Single persistent application-level soundtrack element */}
      <audio
        ref={bgAudioRef}
        src={BACKGROUND_AUDIO_SRC}
        loop
        preload="metadata"
        onError={() => setBgAudioError(true)}
        onEnded={() => {
          const audio = bgAudioRef.current;
          if (!audio) return;
          audio.currentTime = 0;
          audio.play().catch(() => {
            setBgPlaying(false);
          });
        }}
      />
      {children}
    </ScrapbookContext.Provider>
  );
}

export function useScrapbook() {
  const ctx = useContext(ScrapbookContext);
  if (!ctx) throw new Error('useScrapbook must be used inside ScrapbookProvider');
  return ctx;
}
