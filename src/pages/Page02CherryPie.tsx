import { motion } from 'motion/react';
import { CherryPieCharacter } from '../components/CherryPieCharacter';
import { CherrySprig, FloatingScrapbookAccents } from '../components/ScrapbookDecorations';
import { useScrapbook } from '../context/ScrapbookContext';

interface Page02CherryPieProps {
  onNext: () => void;
}

export function Page02CherryPie({ onNext }: Page02CherryPieProps) {
  const { data } = useScrapbook();

  return (
    <section className="relative h-full w-full bg-gingham-burgundy overflow-y-auto scrapbook-scroll-dark flex items-center justify-center px-4 py-16">
      <FloatingScrapbookAccents tone="dark" />

      {/* Subtle warm vignette */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(182,40,66,0.22)_0%,rgba(22,12,16,0.45)_100%)]"
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-xl flex flex-col items-center text-center px-4"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative mb-3"
        >
          {/* Soft cream halo behind character */}
          <div
            className="absolute inset-6 rounded-full bg-[#FFF2DF]/10 blur-2xl pointer-events-none"
            aria-hidden="true"
          />
          <CherryPieCharacter expression="apologetic" size={220} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.22 }}
          className="font-script text-2xl sm:text-3xl text-[#D99BA9]"
        >
          {data.page2.greeting}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.32 }}
          className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#FFF2DF] tracking-wide text-balance leading-tight"
        >
          {data.page2.headline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.42 }}
          className="mt-4 font-editorial text-lg sm:text-xl text-[#F5EADB]/90 max-w-md leading-relaxed"
        >
          {data.page2.message}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.52 }}
          className="mt-8 flex flex-col items-center gap-3"
        >
          <button
            type="button"
            onClick={onNext}
            className="min-h-[48px] px-8 py-3 rounded-xl bg-[#FFF2DF] text-[#500D1D] font-semibold text-base tracking-wide shadow-[0_12px_30px_rgba(22,12,16,0.4)] hover:bg-[#F5EADB] hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer inline-flex items-center gap-2 whitespace-nowrap"
          >
            <span>{data.page2.ctaLabel}</span>
          </button>
          <div className="flex items-center gap-1.5 text-xs text-[#D99BA9]/75">
            <CherrySprig size={16} />
            <span>Tap Cherry Pie anytime to say hi</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
