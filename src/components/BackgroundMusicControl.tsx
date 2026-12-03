import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Music2, Pause, Play, SlidersHorizontal, Volume2, VolumeX } from 'lucide-react';
import { useScrapbook } from '../context/ScrapbookContext';

interface BackgroundMusicControlProps {
  isDarkPage: boolean;
}

export function BackgroundMusicControl({ isDarkPage }: BackgroundMusicControlProps) {
  const {
    bgPlaying,
    bgMuted,
    bgVolume,
    bgAudioError,
    toggleBackgroundMusic,
    toggleBackgroundMute,
    setBackgroundVolume,
  } = useScrapbook();

  const [volumeOpen, setVolumeOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!volumeOpen) return;
    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setVolumeOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
    };
  }, [volumeOpen]);

  const effectivePercent = bgMuted ? 0 : Math.round(bgVolume * 100);

  return (
    <div ref={wrapperRef} className="relative flex items-center gap-0.5 sm:gap-1">
      {/* Play / Pause Button with subtle equalizer animation */}
      <button
        type="button"
        onClick={toggleBackgroundMusic}
        disabled={bgAudioError}
        aria-label={bgPlaying ? 'Pause background music' : 'Play background music'}
        title={bgAudioError ? 'Background soundtrack unavailable' : bgPlaying ? 'Pause music' : 'Play music'}
        className={`min-h-[36px] px-2 sm:px-2.5 rounded-lg inline-flex items-center gap-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
          bgPlaying
            ? isDarkPage
              ? 'bg-[#FFF2DF]/18 text-[#FFF2DF] hover:bg-[#FFF2DF]/25'
              : 'bg-[#75172B]/14 text-[#500D1D] hover:bg-[#75172B]/20'
            : isDarkPage
            ? 'hover:bg-[#FFF2DF]/10 text-[#FFF2DF]/90'
            : 'hover:bg-[#75172B]/10 text-[#500D1D]'
        } disabled:opacity-45 disabled:cursor-not-allowed`}
      >
        {bgPlaying ? <Pause className="w-3.5 h-3.5 shrink-0" /> : <Play className="w-3.5 h-3.5 shrink-0" />}

        {/* Subtle animated bars while music plays */}
        {bgPlaying ? (
          <span className="inline-flex items-end gap-[2px] h-3 w-3.5 justify-center" aria-hidden="true">
            <motion.span
              animate={{ height: ['35%', '100%', '45%'] }}
              transition={{ duration: 0.85, repeat: Infinity, ease: 'easeInOut' }}
              className={`w-[2px] rounded-full ${isDarkPage ? 'bg-[#D99BA9]' : 'bg-[#B62842]'}`}
            />
            <motion.span
              animate={{ height: ['90%', '35%', '85%'] }}
              transition={{ duration: 0.7, repeat: Infinity, ease: 'easeInOut', delay: 0.15 }}
              className={`w-[2px] rounded-full ${isDarkPage ? 'bg-[#FFF2DF]' : 'bg-[#75172B]'}`}
            />
            <motion.span
              animate={{ height: ['45%', '95%', '30%'] }}
              transition={{ duration: 0.95, repeat: Infinity, ease: 'easeInOut', delay: 0.28 }}
              className={`w-[2px] rounded-full ${isDarkPage ? 'bg-[#D99BA9]' : 'bg-[#B62842]'}`}
            />
          </span>
        ) : (
          <Music2 className="w-3.5 h-3.5 opacity-75 hidden sm:inline shrink-0" />
        )}

        <span className="hidden sm:inline">{bgPlaying ? 'Playing' : 'Music'}</span>
      </button>

      {/* Mute / Unmute Button */}
      <button
        type="button"
        onClick={toggleBackgroundMute}
        aria-label={bgMuted || bgVolume === 0 ? 'Unmute background music' : 'Mute background music'}
        title={bgMuted || bgVolume === 0 ? 'Unmute' : 'Mute'}
        className={`min-h-[36px] min-w-[34px] rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
          isDarkPage ? 'hover:bg-[#FFF2DF]/10 text-[#FFF2DF]/90' : 'hover:bg-[#75172B]/10 text-[#500D1D]'
        }`}
      >
        {bgMuted || bgVolume === 0 ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
      </button>

      {/* Volume Slider Toggle */}
      <button
        type="button"
        onClick={() => setVolumeOpen((v) => !v)}
        aria-label="Adjust background music volume"
        aria-expanded={volumeOpen}
        title="Volume"
        className={`min-h-[36px] min-w-[32px] rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
          volumeOpen
            ? isDarkPage
              ? 'bg-[#FFF2DF]/18 text-[#FFF2DF]'
              : 'bg-[#75172B]/14 text-[#500D1D]'
            : isDarkPage
            ? 'hover:bg-[#FFF2DF]/10 text-[#FFF2DF]/80'
            : 'hover:bg-[#75172B]/10 text-[#500D1D]/85'
        }`}
      >
        <SlidersHorizontal className="w-3.5 h-3.5" />
      </button>

      {/* Compact Vintage Volume Popover */}
      <AnimatePresence>
        {volumeOpen && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            transition={{ duration: 0.16 }}
            className={`absolute right-0 top-full mt-2 w-52 rounded-xl border p-3.5 shadow-xl z-50 ${
              isDarkPage
                ? 'bg-[#500D1D] border-[#D99BA9]/35 text-[#FFF2DF]'
                : 'bg-[#FFF2DF] border-[#75172B]/25 text-[#500D1D]'
            }`}
          >
            <div className="flex items-center justify-between text-[11px] font-medium mb-2">
              <span className="font-script text-base leading-none">Our Piano Melody</span>
              <span className="font-mono tabular-nums opacity-80">{effectivePercent}%</span>
            </div>

            <input
              type="range"
              min={0}
              max={100}
              value={effectivePercent}
              onChange={(e) => setBackgroundVolume(Number(e.target.value) / 100)}
              aria-label="Background music volume"
              className="w-full accent-[#B62842] cursor-pointer h-1.5 rounded-lg"
            />

            <div className="mt-2.5 flex items-center justify-between text-[10px] opacity-75">
              <span>{bgPlaying ? 'Softly playing' : 'Paused'}</span>
              <button
                type="button"
                onClick={toggleBackgroundMute}
                className="underline hover:opacity-100 cursor-pointer"
              >
                {bgMuted ? 'Unmute' : 'Mute'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
