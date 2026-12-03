import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Disc3, ExternalLink, Music2, Pause, Play } from 'lucide-react';
import { SongTrack } from '../config/scrapbookData';
import { useScrapbook } from '../context/ScrapbookContext';
import { parseMusicLink } from '../utils/imageHelper';
import { CherrySprig, WashiTape } from '../components/ScrapbookDecorations';

export function Page07Songs() {
  const { data, bgSessionId, pauseBackgroundMusic } = useScrapbook();
  const tracks = data.page7.tracks;

  const [selectedId, setSelectedId] = useState<string>(tracks[0]?.id || '');
  const [isPlaying, setIsPlaying] = useState(false);

  const activeTrack = tracks.find((t) => t.id === selectedId) || tracks[0];
  const parsedLink = activeTrack ? parseMusicLink(activeTrack.audioUrl) : { kind: 'none' as const };

  // If the visitor restarts background music from the top bar, pause the embedded Page 07 track.
  useEffect(() => {
    if (bgSessionId > 0) {
      setIsPlaying(false);
    }
  }, [bgSessionId]);

  const handleSelectTrack = (track: SongTrack, pauseBg = true) => {
    if (pauseBg) {
      pauseBackgroundMusic();
    }
    if (track.id !== selectedId) {
      setSelectedId(track.id);
    }
    setIsPlaying(true);
  };

  const handleOpenYouTube = (track: SongTrack) => {
    pauseBackgroundMusic();
    setSelectedId(track.id);
    setIsPlaying(false);
  };

  const handlePlayToggle = (track: SongTrack) => {
    if (track.id !== selectedId) {
      pauseBackgroundMusic();
      setSelectedId(track.id);
      setIsPlaying(true);
      return;
    }
    const nextPlaying = !isPlaying;
    if (nextPlaying) {
      pauseBackgroundMusic();
    }
    setIsPlaying(nextPlaying);
  };

  return (
    <section className="relative h-full w-full bg-gingham-cream overflow-y-auto scrapbook-scroll px-4 pt-16 pb-24 sm:px-8 sm:pt-20 sm:pb-24">
      <div className="mx-auto w-full max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-2xl mx-auto mb-8"
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#B62842] uppercase">
            <Music2 className="w-4 h-4" />
            <span>Our Soundtrack</span>
          </div>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#500D1D] text-balance">
            {data.page7.heading}
          </h1>
          <p className="mt-2 font-editorial text-lg text-[#75172B]/85">{data.page7.subheading}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left Column: Vintage Vinyl Turntable */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="lg:col-span-5 relative bg-[#500D1D] border border-[#D99BA9]/30 rounded-2xl p-6 shadow-[0_20px_44px_rgba(80,13,29,0.28)] flex flex-col items-center text-center"
          >
            <WashiTape variant="dusty" className="absolute -top-2.5 left-8 -rotate-3" />

            {/* Vinyl Record + Animated Tonearm */}
            <div className="relative w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center my-2">
              <div className={isPlaying ? 'animate-vinyl-spin' : 'animate-vinyl-paused'}>
                <svg viewBox="0 0 240 240" className="w-56 h-56 sm:w-64 sm:h-64 drop-shadow-2xl">
                  <circle cx="120" cy="120" r="115" fill="#160C10" stroke="#2D1B22" strokeWidth="2" />
                  {[102, 90, 78, 66, 54].map((r) => (
                    <circle
                      key={r}
                      cx="120"
                      cy="120"
                      r={r}
                      fill="none"
                      stroke="#FFF2DF"
                      strokeWidth="0.6"
                      opacity="0.14"
                    />
                  ))}
                  <path
                    d="M35 60 A105 105 0 0 1 180 35 L120 120 Z"
                    fill="#FFF2DF"
                    opacity="0.05"
                  />
                  <circle cx="120" cy="120" r="42" fill="#B62842" stroke="#FFF2DF" strokeWidth="1.5" />
                  <circle cx="120" cy="120" r="34" fill="none" stroke="#FFF2DF" strokeWidth="0.8" opacity="0.5" />
                  <text
                    x="120"
                    y="107"
                    textAnchor="middle"
                    fill="#FFF2DF"
                    fontSize="8.5"
                    fontFamily="Playfair Display, serif"
                    letterSpacing="1.5"
                  >
                    CHERRY PIE
                  </text>
                  <text
                    x="120"
                    y="139"
                    textAnchor="middle"
                    fill="#FFF2DF"
                    fontSize="7"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    opacity="0.85"
                  >
                    SIDE A · FOR YOU
                  </text>
                  <circle cx="120" cy="120" r="6" fill="#FFF2DF" />
                </svg>
              </div>

              {/* Tonearm */}
              <motion.div
                animate={{ rotate: isPlaying ? 24 : 2 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: '24px 20px' }}
                className="absolute -top-1 right-1 sm:right-2 pointer-events-none"
              >
                <svg width="78" height="125" viewBox="0 0 78 125" fill="none">
                  <circle cx="24" cy="20" r="13" fill="#F5EADB" stroke="#75172B" strokeWidth="2.5" />
                  <path d="M24 20 L38 88 L26 106" stroke="#D99BA9" strokeWidth="4" strokeLinecap="round" />
                  <rect x="19" y="102" width="12" height="18" rx="3" transform="rotate(28 19 102)" fill="#FFF2DF" />
                </svg>
              </motion.div>
            </div>

            {/* Active Song Readout */}
            {activeTrack && (
              <div className="mt-3 w-full">
                <p className="font-display text-xl font-semibold text-[#FFF2DF]">
                  {activeTrack.title}
                </p>
                <p className="text-sm text-[#D99BA9]">{activeTrack.artist}</p>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handlePlayToggle(activeTrack)}
                    className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[#FFF2DF] text-[#500D1D] font-semibold text-sm hover:bg-[#F5EADB] transition-colors inline-flex items-center gap-2 cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    <span>{isPlaying ? 'Pause Record' : 'Spin Record'}</span>
                  </button>

                  <a
                    href={activeTrack.audioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleOpenYouTube(activeTrack)}
                    className="min-h-[44px] px-4 py-2.5 rounded-xl border border-[#FFF2DF]/30 bg-[#75172B] text-[#FFF2DF] font-medium text-sm hover:bg-[#B62842] transition-colors inline-flex items-center gap-1.5"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Open on YouTube</span>
                  </a>
                </div>

                {/* Embedded YouTube Frame when user spins the record */}
                {isPlaying && (parsedLink.kind === 'spotify' || parsedLink.kind === 'youtube') && parsedLink.embedUrl && (
                  <div className="mt-4 w-full overflow-hidden rounded-xl border border-[#FFF2DF]/20 bg-[#160C10]">
                    <iframe
                      src={parsedLink.embedUrl}
                      title={activeTrack.title}
                      width="100%"
                      height={165}
                      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                      loading="lazy"
                      className="border-0"
                    />
                  </div>
                )}
              </div>
            )}
          </motion.div>

          {/* Right Column: Permanent 5-Song Scrapbook Playlist */}
          <div className="lg:col-span-7 space-y-3.5">
            {tracks.map((track, idx) => {
              const isSelected = track.id === activeTrack?.id;
              const trackPlaying = isSelected && isPlaying;

              return (
                <motion.div
                  key={track.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * idx }}
                  className={`rounded-2xl border p-4 sm:p-5 transition-all paper-grain ${
                    isSelected
                      ? 'bg-[#FFF2DF] border-[#75172B] shadow-[0_12px_28px_rgba(80,13,29,0.14)]'
                      : 'bg-[#F5EADB] border-[#75172B]/20 hover:border-[#75172B]/45'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => handlePlayToggle(track)}
                      aria-label={trackPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
                      className={`min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                        trackPlaying
                          ? 'bg-[#B62842] text-[#FFF2DF]'
                          : 'bg-[#500D1D] text-[#FFF2DF] hover:bg-[#75172B]'
                      }`}
                    >
                      {trackPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                    </button>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono tabular-nums text-[#B62842]">
                          TRACK {String(idx + 1).padStart(2, '0')}
                        </span>
                        <a
                          href={track.audioUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => handleOpenYouTube(track)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#75172B] hover:text-[#B62842] hover:underline shrink-0"
                        >
                          <span>YouTube</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleSelectTrack(track, true)}
                        className="text-left w-full cursor-pointer"
                      >
                        <h2 className="font-display text-lg sm:text-xl font-semibold text-[#500D1D]">
                          {track.title}
                        </h2>
                        <p className="text-xs font-medium text-[#75172B]">{track.artist}</p>
                        <p className="mt-1.5 font-editorial italic text-base leading-relaxed text-[#160C10]/90">
                          “{track.note}”
                        </p>
                      </button>

                      <div className="mt-2 flex items-center gap-2 text-[11px] text-[#75172B]/75">
                        <Disc3 className={`w-3.5 h-3.5 ${trackPlaying ? 'animate-spin' : ''}`} />
                        <span>{trackPlaying ? 'Spinning now' : 'Tap play or open on YouTube'}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}

            <div className="flex items-center justify-center gap-2 pt-1 text-xs text-[#75172B]/75">
              <CherrySprig size={16} />
              <span>Music never autoplays — press play whenever you are ready</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
