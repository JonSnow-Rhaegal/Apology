import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Heart, RotateCcw } from 'lucide-react';
import { CherryPieCharacter } from '../components/CherryPieCharacter';
import { CherrySprig, FloatingScrapbookAccents, WaxSeal } from '../components/ScrapbookDecorations';
import { useScrapbook } from '../context/ScrapbookContext';

interface Page09FinalLetterProps {
  onRestart: () => void;
}

interface BurstParticle {
  id: number;
  x: number;
  delay: number;
  kind: 'heart' | 'cherry';
  scale: number;
}

export function Page09FinalLetter({ onRestart }: Page09FinalLetterProps) {
  const { data, isEditMode, updatePage9 } = useScrapbook();
  const [particles, setParticles] = useState<BurstParticle[]>([]);

  const triggerShower = () => {
    const batch: BurstParticle[] = Array.from({ length: 18 }).map((_, i) => ({
      id: Date.now() + i,
      x: 8 + Math.random() * 84,
      delay: Math.random() * 0.45,
      kind: i % 3 === 0 ? 'cherry' : 'heart',
      scale: 0.75 + Math.random() * 0.55,
    }));
    setParticles(batch);
    window.setTimeout(() => {
      setParticles([]);
    }, 3400);
  };

  return (
    <section className="relative h-full w-full bg-[#500D1D] bg-gingham-burgundy overflow-y-auto scrapbook-scroll-dark flex items-center justify-center px-4 pt-16 pb-24 sm:px-8 sm:pt-20 sm:pb-24">
      <FloatingScrapbookAccents tone="dark" />

      {/* Subtle warm glowing particles in background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {[
          { top: '14%', left: '18%', d: 4.5 },
          { top: '28%', right: '15%', d: 5.2 },
          { top: '65%', left: '14%', d: 6 },
          { top: '72%', right: '20%', d: 4.8 },
          { top: '45%', left: '50%', d: 5.5 },
        ].map((glow, i) => (
          <motion.span
            key={i}
            className="absolute w-2.5 h-2.5 rounded-full bg-[#FFF2DF]/30 blur-[2px]"
            style={{ top: glow.top, left: glow.left, right: glow.right }}
            animate={{ opacity: [0.2, 0.7, 0.2], scale: [1, 1.35, 1] }}
            transition={{ duration: glow.d, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>

      {/* Interactive Shower of Hearts & Cherries */}
      <AnimatePresence>
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ y: '95vh', opacity: 1, scale: p.scale }}
            animate={{ y: '-12vh', opacity: [1, 1, 0], rotate: [0, 18, -18, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2.7, delay: p.delay, ease: 'easeOut' }}
            style={{ left: `${p.x}%` }}
            className="pointer-events-none fixed bottom-0 z-50"
          >
            {p.kind === 'heart' ? (
              <svg width="26" height="26" viewBox="0 0 24 24" fill="#D99BA9">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            ) : (
              <CherrySprig size={28} />
            )}
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Final Cream Stationery Card */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-2xl bg-[#FFF2DF] border-2 border-[#D99BA9]/50 rounded-2xl px-6 py-8 sm:px-11 sm:py-10 shadow-[0_26px_64px_rgba(22,12,16,0.5)] text-center paper-grain"
      >
        <div className="absolute -top-6 left-1/2 -translate-x-1/2">
          <WaxSeal size={58} />
        </div>

        <p className="mt-3 text-xs font-semibold tracking-[0.18em] text-[#B62842] uppercase">
          Page 09 · Forever & Always
        </p>
        <h1 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#500D1D] text-balance">
          {data.page9.heading}
        </h1>

        <div className="mt-5">
          {isEditMode ? (
            <textarea
              rows={4}
              value={data.page9.mainMessage}
              onChange={(e) => updatePage9({ mainMessage: e.target.value })}
              className="w-full rounded-xl border border-dashed border-[#B62842]/50 bg-white/80 p-3 font-editorial text-lg text-[#160C10]"
            />
          ) : (
            <p className="font-editorial text-xl sm:text-2xl leading-relaxed text-[#160C10]">
              {data.page9.mainMessage}
            </p>
          )}
        </div>

        <div className="mt-5">
          {isEditMode ? (
            <input
              type="text"
              value={data.page9.closingLine}
              onChange={(e) => updatePage9({ closingLine: e.target.value })}
              className="w-full text-center rounded-lg border border-dashed border-[#B62842]/50 bg-white/80 px-3 py-1.5 font-display text-2xl font-semibold text-[#B62842]"
            />
          ) : (
            <p className="font-display text-2xl sm:text-3xl font-semibold text-[#B62842]">
              {data.page9.closingLine}
            </p>
          )}
        </div>

        {/* Happier Cherry Pie + Handwritten Signature */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-7">
          <CherryPieCharacter expression="happy" size={148} />
          <div className="text-center sm:text-left">
            {isEditMode ? (
              <textarea
                rows={2}
                value={data.page9.signature}
                onChange={(e) => updatePage9({ signature: e.target.value })}
                className="rounded-lg border border-dashed border-[#B62842]/50 bg-white/80 p-2 font-script text-2xl text-[#500D1D]"
              />
            ) : (
              <p className="font-script text-3xl sm:text-4xl text-[#500D1D] whitespace-pre-line leading-snug">
                {data.page9.signature}
              </p>
            )}
          </div>
        </div>

        {/* Interactive Final Actions */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={triggerShower}
            className="min-h-[46px] px-6 py-2.5 rounded-xl bg-[#B62842] text-[#FFF2DF] font-semibold text-sm hover:bg-[#75172B] active:scale-[0.98] transition-all inline-flex items-center gap-2 cursor-pointer shadow-md whitespace-nowrap"
          >
            <Heart className="w-4 h-4 fill-current" />
            <span>Send Love ♡</span>
          </button>

          <button
            type="button"
            onClick={onRestart}
            className="min-h-[46px] px-5 py-2.5 rounded-xl border border-[#75172B]/30 bg-[#F5EADB] text-[#500D1D] font-medium text-sm hover:bg-[#D99BA9]/25 transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Read Again</span>
          </button>
        </div>
      </motion.div>
    </section>
  );
}
