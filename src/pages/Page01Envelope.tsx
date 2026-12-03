import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useScrapbook } from '../context/ScrapbookContext';
import { CherrySprig, FloatingScrapbookAccents, VintageStamp, WaxSeal } from '../components/ScrapbookDecorations';

interface Page01EnvelopeProps {
  onOpenNext: () => void;
}

export function Page01Envelope({ onOpenNext }: Page01EnvelopeProps) {
  const { data, startBackgroundMusic } = useScrapbook();
  const [noCount, setNoCount] = useState(0);
  const [isOpening, setIsOpening] = useState(false);

  const noMessages = data.page1.noResponses;
  const activeNoMessage = noCount > 0 ? noMessages[(noCount - 1) % noMessages.length] : null;

  const handleYes = () => {
    if (isOpening) return;
    setIsOpening(true);
    void startBackgroundMusic(true);
    window.setTimeout(() => {
      onOpenNext();
    }, 1350);
  };

  const handleNo = () => {
    if (isOpening) return;
    setNoCount((c) => c + 1);
  };

  return (
    <section className="relative h-full w-full bg-gingham-cream overflow-y-auto scrapbook-scroll flex items-center justify-center px-4 py-14 sm:py-16">
      <FloatingScrapbookAccents tone="light" />

      {/* Warm cream stationery card backing */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-xl bg-[#FFF2DF] border border-[#75172B]/20 shadow-[0_20px_50px_rgba(80,13,29,0.16)] rounded-2xl px-6 py-8 sm:px-10 sm:py-10 text-center paper-grain"
      >
        {/* Decorative top stamp & cherry sprig */}
        <div className="flex items-center justify-between mb-4">
          <CherrySprig size={30} className="opacity-85" />
          <VintageStamp label="SPECIAL DELIVERY" sublabel="FOR YOU ♡" className="rotate-2 scale-90 sm:scale-100" />
        </div>

        <h1 className="font-display text-2xl sm:text-4xl font-semibold text-[#500D1D] tracking-tight text-balance">
          {data.page1.title}
        </h1>
        <p className="mt-2.5 font-editorial text-lg sm:text-xl text-[#75172B] leading-relaxed max-w-md mx-auto">
          {data.page1.subtitle}
        </p>

        {/* Interactive Burgundy Vintage Envelope */}
        <div className="relative mx-auto mt-7 mb-7 w-full max-w-[310px] sm:max-w-[340px] h-[215px] sm:h-[230px] flex items-end justify-center">
          {/* Envelope Shadow */}
          <div className="relative w-full h-[185px] sm:h-[195px] rounded-b-xl rounded-t-md bg-[#500D1D] shadow-[0_18px_36px_rgba(22,12,16,0.28)] overflow-visible">
            {/* Inner cream letter peeking out when YES is clicked */}
            <motion.div
              initial={{ y: 12, opacity: 0.92 }}
              animate={
                isOpening
                  ? { y: -74, opacity: 1, scale: 1.03 }
                  : noCount > 0
                  ? { rotate: [0, -2, 2, 0] }
                  : { y: 12, opacity: 0.92 }
              }
              transition={{ duration: isOpening ? 0.75 : 0.35, delay: isOpening ? 0.3 : 0, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-x-4 top-3 h-[145px] bg-[#FFF2DF] border border-[#D99BA9] rounded-md shadow-md px-4 py-4 flex flex-col items-center justify-center z-10"
            >
              <span className="font-script text-2xl text-[#75172B]">For my favourite human ♡</span>
              <span className="mt-1 text-xs text-[#B62842]/80 tracking-wide">
                From your Cherry Pie
              </span>
            </motion.div>

            {/* Envelope inner dark lining */}
            <div className="absolute inset-0 bg-[#3B0814] rounded-b-xl rounded-t-md z-0" />

            {/* Envelope bottom & side folds */}
            <svg
              viewBox="0 0 340 195"
              className="absolute inset-0 w-full h-full z-20 pointer-events-none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {/* Left triangle */}
              <polygon points="0,0 170,112 0,195" fill="#631125" />
              {/* Right triangle */}
              <polygon points="340,0 170,112 340,195" fill="#580E20" />
              {/* Bottom triangle */}
              <polygon points="0,195 170,96 340,195" fill="#75172B" />
              {/* Subtle gold-cream stitch border */}
              <polyline
                points="6,190 170,100 334,190"
                fill="none"
                stroke="#D99BA9"
                strokeWidth="1"
                strokeDasharray="4 4"
                opacity="0.45"
              />
            </svg>

            {/* Top Flap (animates open when YES clicked) */}
            <motion.div
              initial={{ rotateX: 0 }}
              animate={{ rotateX: isOpening ? 175 : 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: 'top center', transformStyle: 'preserve-3d' }}
              className={`absolute top-0 left-0 right-0 h-[112px] ${isOpening ? 'z-0' : 'z-30'}`}
            >
              <svg viewBox="0 0 340 112" className="w-full h-full drop-shadow-md" preserveAspectRatio="none">
                <polygon points="0,0 340,0 170,112" fill="#7B192E" stroke="#500D1D" strokeWidth="1" />
                <polyline
                  points="14,6 170,104 326,6"
                  fill="none"
                  stroke="#FFF2DF"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                  opacity="0.3"
                />
              </svg>
            </motion.div>

            {/* Red Wax Seal centered on flap tip */}
            <motion.div
              animate={
                isOpening
                  ? { scale: 0.8, opacity: 0, y: -24 }
                  : noCount > 0
                  ? { rotate: [0, -8, 8, -4, 0] }
                  : { scale: 1, opacity: 1 }
              }
              transition={{ duration: 0.4 }}
              className="absolute left-1/2 top-[84px] -translate-x-1/2 z-40"
            >
              <WaxSeal size={58} />
            </motion.div>
          </div>
        </div>

        {/* Playful response when NO is clicked */}
        <AnimatePresence mode="wait">
          {activeNoMessage && !isOpening && (
            <motion.div
              key={noCount}
              initial={{ opacity: 0, y: 6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mb-5 px-4 py-2.5 rounded-xl bg-[#F5EADB] border border-[#D99BA9] text-[#75172B] font-script text-xl sm:text-2xl shadow-xs"
            >
              {activeNoMessage}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Action Buttons */}
        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handleNo}
            disabled={isOpening}
            className="min-h-[46px] min-w-[104px] px-6 py-2.5 rounded-xl border border-[#75172B]/35 bg-[#F5EADB] text-[#75172B] font-medium text-sm tracking-wide hover:bg-[#D99BA9]/25 active:scale-[0.98] transition-all cursor-pointer disabled:opacity-50 whitespace-nowrap"
          >
            NO
          </button>
          <motion.button
            type="button"
            onClick={handleYes}
            disabled={isOpening}
            animate={noCount > 0 && !isOpening ? { scale: [1, 1.06, 1] } : {}}
            transition={{ duration: 0.45 }}
            className="min-h-[46px] min-w-[132px] px-8 py-2.5 rounded-xl bg-[#75172B] text-[#FFF2DF] font-semibold text-sm tracking-wide shadow-[0_8px_20px_rgba(117,23,43,0.3)] hover:bg-[#B62842] active:scale-[0.98] transition-all cursor-pointer disabled:opacity-70 whitespace-nowrap"
          >
            {isOpening ? 'Opening...' : 'YES ♡'}
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}
