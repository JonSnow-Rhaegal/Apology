import { motion } from 'motion/react';
import { CherryPieCharacter } from '../components/CherryPieCharacter';
import { PressedFlower, WaxSeal } from '../components/ScrapbookDecorations';
import { useScrapbook } from '../context/ScrapbookContext';

export function Page04Letter() {
  const { data } = useScrapbook();

  return (
    <section className="relative h-full w-full bg-[#500D1D] bg-gingham-burgundy overflow-y-auto scrapbook-scroll-dark px-4 pt-16 pb-24 sm:px-8 sm:pt-20 sm:pb-24">
      <div className="mx-auto w-full max-w-3xl">
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative ruled-stationery border-2 border-[#75172B]/30 rounded-2xl shadow-[0_24px_54px_rgba(22,12,16,0.45)] p-6 sm:p-10 md:p-12 paper-grain"
        >
          {/* Decorative inner burgundy hairline border */}
          <div
            className="pointer-events-none absolute inset-3 sm:inset-4 rounded-xl border border-[#75172B]/20"
            aria-hidden="true"
          />

          {/* Pressed Flowers & Wax Seal */}
          <PressedFlower
            variant="rose"
            size={64}
            className="pointer-events-none absolute -top-4 -left-3 sm:left-2 -rotate-12 opacity-90"
          />
          <PressedFlower
            variant="daisy"
            size={56}
            className="pointer-events-none absolute bottom-5 left-4 rotate-12 opacity-80"
          />
          <div className="absolute -top-4 right-5 sm:right-8">
            <WaxSeal size={58} />
          </div>

          <div className="relative z-10">
            <p className="text-xs font-medium tracking-[0.16em] text-[#B62842] uppercase">
              From My Heart
            </p>
            <h1 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#500D1D]">
              {data.page4.heading}
            </h1>

            {/* Salutation */}
            <p className="mt-6 font-script text-2xl sm:text-3xl text-[#75172B]">
              {data.page4.salutation}
            </p>

            {/* Permanent Apology Letter */}
            <div className="mt-4 font-script text-2xl sm:text-[26px] leading-[32px] text-[#160C10] whitespace-pre-line">
              {data.page4.letterContent}
            </div>

            {/* Signature & Mini Cherry Pie */}
            <div className="mt-8 flex items-end justify-between gap-4 pt-4">
              <CherryPieCharacter expression="shy" size={92} className="shrink-0" />
              <div className="text-right">
                <p className="font-editorial italic text-base text-[#75172B]/80">Always yours,</p>
                <p className="font-script text-3xl sm:text-4xl text-[#500D1D] font-bold">
                  {data.page4.signature}
                </p>
              </div>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
