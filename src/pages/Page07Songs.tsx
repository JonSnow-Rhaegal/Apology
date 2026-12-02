import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Disc3, Link2, Music2, Pause, Play, Plus, Upload } from 'lucide-react';
import { SongTrack } from '../config/scrapbookData';
import { useScrapbook } from '../context/ScrapbookContext';
import { parseMusicLink, readAudioFile } from '../utils/imageHelper';
import { CherrySprig, WashiTape } from '../components/ScrapbookDecorations';

export function Page07Songs() {
  const { data, isEditMode, updateTrack, updateData } = useScrapbook();
  const tracks = data.page7.tracks;

  const [selectedId, setSelectedId] = useState<string>(tracks[0]?.id || '');
  const [isPlaying, setIsPlaying] = useState(false);
  const [editingTrackId, setEditingTrackId] = useState<string | null>(null);
  const [statusNote, setStatusNote] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const uploadTargetIdRef = useRef<string | null>(null);

  const activeTrack = tracks.find((t) => t.id === selectedId) || tracks[0];
  const parsedLink = activeTrack ? parseMusicLink(activeTrack.audioUrl) : { kind: 'none' as const };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTime = () => {
      setProgress(audio.currentTime || 0);
      setDuration(audio.duration || 0);
    };
    const handleEnded = () => setIsPlaying(false);
    const handleError = () => {
      setIsPlaying(false);
      if (activeTrack?.audioUrl && parsedLink.kind === 'audio') {
        setStatusNote('Could not stream that audio URL directly. Try uploading an MP3/M4A file or pasting a Spotify/YouTube link.');
      }
    };

    audio.addEventListener('timeupdate', handleTime);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);
    return () => {
      audio.removeEventListener('timeupdate', handleTime);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
    };
  }, [activeTrack?.audioUrl, parsedLink.kind]);

  // Stop playback when switching away from audio track
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    audio.currentTime = 0;
    setIsPlaying(false);
    setProgress(0);
    setDuration(0);
    setStatusNote(null);
  }, [selectedId]);

  const handlePlayToggle = async (track: SongTrack) => {
    if (track.id !== selectedId) {
      setSelectedId(track.id);
    }

    const link = parseMusicLink(track.audioUrl);
    if (link.kind === 'none') {
      setStatusNote('Add an audio file or Spotify/YouTube/MP3 link to play this track.');
      setEditingTrackId(track.id);
      return;
    }

    if (link.kind === 'spotify' || link.kind === 'youtube') {
      setSelectedId(track.id);
      setIsPlaying((prev) => (track.id === selectedId ? !prev : true));
      setStatusNote(null);
      return;
    }

    const audio = audioRef.current;
    if (!audio) return;

    if (track.id === selectedId && isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      if (audio.src !== track.audioUrl) {
        audio.src = track.audioUrl;
      }
      try {
        await audio.play();
        setIsPlaying(true);
        setStatusNote(null);
      } catch {
        setStatusNote('Tap play again or check that the audio link is valid.');
      }
    }
  };

  const handleAudioUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const targetId = uploadTargetIdRef.current;
    if (!file || !targetId) return;
    try {
      const { url, persisted } = await readAudioFile(file);
      const cleanName = file.name.replace(/\.[^/.]+$/, '');
      const existing = tracks.find((t) => t.id === targetId);
      updateTrack(targetId, {
        audioUrl: url,
        title: existing && existing.title.startsWith('Song Title') ? cleanName : existing?.title || cleanName,
      });
      setSelectedId(targetId);
      setStatusNote(
        persisted
          ? 'Audio added! Press Play to spin the record.'
          : 'Audio loaded for this session (files over 3.5MB are not saved across page reloads).'
      );
    } catch {
      setStatusNote('Could not read that audio file.');
    }
    e.target.value = '';
  };

  const handleAddTrack = () => {
    const newTrack: SongTrack = {
      id: `track-${Date.now()}`,
      title: `Song Title #${tracks.length + 1}`,
      artist: 'Artist Name',
      note: 'Write why this song reminds you of him...',
      audioUrl: '',
    };
    updateData((prev) => ({
      ...prev,
      page7: {
        ...prev.page7,
        tracks: [...prev.page7.tracks, newTrack],
      },
    }));
    setSelectedId(newTrack.id);
    setEditingTrackId(newTrack.id);
  };

  const formatTime = (sec: number) => {
    if (!Number.isFinite(sec) || sec <= 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  return (
    <section className="relative h-full w-full bg-gingham-cream overflow-y-auto scrapbook-scroll px-4 pt-16 pb-24 sm:px-8 sm:pt-20 sm:pb-24">
      <audio ref={audioRef} preload="none" />
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        onChange={handleAudioUpload}
        className="hidden"
      />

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
                  {/* Outer black vinyl disc */}
                  <circle cx="120" cy="120" r="115" fill="#160C10" stroke="#2D1B22" strokeWidth="2" />
                  {/* Subtle vinyl grooves */}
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
                  {/* Diagonal sheen */}
                  <path
                    d="M35 60 A105 105 0 0 1 180 35 L120 120 Z"
                    fill="#FFF2DF"
                    opacity="0.05"
                  />
                  {/* Burgundy Center Record Label */}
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
                  {/* Spindle Hole */}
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
                <p className="font-display text-xl font-semibold text-[#FFF2DF] truncate">
                  {activeTrack.title}
                </p>
                <p className="text-sm text-[#D99BA9] truncate">{activeTrack.artist}</p>

                {parsedLink.kind === 'audio' && (
                  <div className="mt-4 w-full">
                    <div className="h-1.5 w-full rounded-full bg-[#FFF2DF]/15 overflow-hidden">
                      <div
                        className="h-full bg-[#D99BA9] transition-all"
                        style={{ width: duration > 0 ? `${(progress / duration) * 100}%` : '0%' }}
                      />
                    </div>
                    <div className="mt-1.5 flex justify-between text-[11px] font-mono tabular-nums text-[#F5EADB]/70">
                      <span>{formatTime(progress)}</span>
                      <span>{formatTime(duration)}</span>
                    </div>
                  </div>
                )}

                <div className="mt-4 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => handlePlayToggle(activeTrack)}
                    className="min-h-[46px] px-7 py-2.5 rounded-xl bg-[#FFF2DF] text-[#500D1D] font-semibold text-sm hover:bg-[#F5EADB] transition-colors inline-flex items-center gap-2 cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    <span>{isPlaying ? 'Pause Record' : 'Play Record'}</span>
                  </button>
                </div>

                {/* Embedded Spotify / YouTube Frame if user added a streaming link */}
                {isPlaying && (parsedLink.kind === 'spotify' || parsedLink.kind === 'youtube') && parsedLink.embedUrl && (
                  <div className="mt-4 w-full overflow-hidden rounded-xl border border-[#FFF2DF]/20 bg-[#160C10]">
                    <iframe
                      src={parsedLink.embedUrl}
                      title={activeTrack.title}
                      width="100%"
                      height={parsedLink.kind === 'spotify' ? 80 : 155}
                      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                      loading="lazy"
                      className="border-0"
                    />
                  </div>
                )}

                {statusNote && (
                  <p className="mt-3 text-xs text-[#F5EADB]/85 bg-[#75172B]/70 rounded-lg px-3 py-2">
                    {statusNote}
                  </p>
                )}
              </div>
            )}
          </motion.div>

          {/* Right Column: Editable Scrapbook Playlist */}
          <div className="lg:col-span-7 space-y-3.5">
            {tracks.map((track, idx) => {
              const isSelected = track.id === activeTrack?.id;
              const trackPlaying = isSelected && isPlaying;
              const isEditingThis = editingTrackId === track.id || isEditMode;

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

                    <div
                      className="flex-1 min-w-0 cursor-pointer"
                      onClick={() => setSelectedId(track.id)}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono tabular-nums text-[#B62842]">
                          TRACK {String(idx + 1).padStart(2, '0')}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setEditingTrackId(editingTrackId === track.id ? null : track.id);
                          }}
                          className="min-h-[32px] px-2 text-xs font-medium text-[#75172B] hover:underline cursor-pointer"
                        >
                          {editingTrackId === track.id ? 'Done' : 'Edit Song'}
                        </button>
                      </div>

                      {isEditingThis ? (
                        <div className="mt-2 space-y-2" onClick={(e) => e.stopPropagation()}>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <input
                              type="text"
                              value={track.title}
                              onChange={(e) => updateTrack(track.id, { title: e.target.value })}
                              placeholder="Song title"
                              className="rounded-lg border border-[#75172B]/30 bg-white/80 px-3 py-1.5 text-sm font-semibold text-[#500D1D]"
                            />
                            <input
                              type="text"
                              value={track.artist}
                              onChange={(e) => updateTrack(track.id, { artist: e.target.value })}
                              placeholder="Artist name"
                              className="rounded-lg border border-[#75172B]/30 bg-white/80 px-3 py-1.5 text-sm text-[#75172B]"
                            />
                          </div>
                          <input
                            type="text"
                            value={track.note}
                            onChange={(e) => updateTrack(track.id, { note: e.target.value })}
                            placeholder="Why this song reminds you of him..."
                            className="w-full rounded-lg border border-[#75172B]/30 bg-white/80 px-3 py-1.5 text-sm text-[#160C10]"
                          />
                          <div className="flex flex-col sm:flex-row gap-2">
                            <div className="relative flex-1">
                              <Link2 className="w-4 h-4 text-[#75172B]/60 absolute left-2.5 top-2.5" />
                              <input
                                type="url"
                                value={track.audioUrl.startsWith('data:') ? '' : track.audioUrl}
                                onChange={(e) => updateTrack(track.id, { audioUrl: e.target.value })}
                                placeholder="Paste MP3, Spotify, or YouTube link"
                                className="w-full rounded-lg border border-[#75172B]/30 bg-white/80 pl-8 pr-3 py-1.5 text-xs text-[#160C10]"
                              />
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                uploadTargetIdRef.current = track.id;
                                fileInputRef.current?.click();
                              }}
                              className="min-h-[36px] px-3 py-1.5 rounded-lg bg-[#75172B] text-[#FFF2DF] text-xs font-medium inline-flex items-center justify-center gap-1.5 hover:bg-[#B62842] cursor-pointer shrink-0"
                            >
                              <Upload className="w-3.5 h-3.5" />
                              <span>Upload Audio</span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <h2 className="font-display text-lg sm:text-xl font-semibold text-[#500D1D] truncate">
                            {track.title}
                          </h2>
                          <p className="text-xs font-medium text-[#75172B]">{track.artist}</p>
                          <p className="mt-1.5 font-editorial italic text-base text-[#160C10]/85">
                            “{track.note}”
                          </p>
                          <div className="mt-2 flex items-center gap-2 text-[11px] text-[#75172B]/70">
                            <Disc3 className="w-3.5 h-3.5" />
                            <span>
                              {track.audioUrl ? 'Audio ready — tap Play' : 'Tap "Edit Song" to attach audio or a link'}
                            </span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}

            <button
              type="button"
              onClick={handleAddTrack}
              className="w-full min-h-[46px] rounded-xl border border-dashed border-[#75172B]/40 bg-[#FFF2DF]/70 text-[#75172B] text-sm font-medium hover:bg-[#FFF2DF] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Another Song</span>
            </button>

            <div className="flex items-center justify-center gap-2 pt-1 text-xs text-[#75172B]/75">
              <CherrySprig size={16} />
              <span>Music never autoplays — press Play whenever you are ready</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
