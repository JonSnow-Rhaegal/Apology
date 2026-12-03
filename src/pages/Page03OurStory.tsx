import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Heart } from 'lucide-react';
import { RibbonBow, VintageStamp, WashiTape } from '../components/ScrapbookDecorations';
import { useScrapbook } from '../context/ScrapbookContext';
import { calculateRelationshipDuration, RelationshipDuration } from '../utils/relationshipTimer';

export function Page03OurStory() {
  const { data } = useScrapbook();
  const [elapsed, setElapsed] = useState<RelationshipDuration>(() => calculateRelationshipDuration());

  useEffect(() => {
    setElapsed(calculateRelationshipDuration());
    const interval = window.setInterval(() => {
      setElapsed(calculateRelationshipDuration());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const padTwo = (value: number) => String(value).padStart(2, '0');

  return (
    <section className="relative h-full w-full bg-gingham-cream overflow-y-auto scrapbook-scroll px-4 pt-16 pb-24 sm:px-8 sm:pt-20 sm:pb-24">
      <div className="mx-auto w-full max-w-5xl">
        {/* Scrapbook Spread Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="relative bg-[#FFF2DF] border border-[#75172B]/20 rounded-2xl px-5 py-7 sm:px-10 sm:py-8 shadow-[0_14px_34px_rgba(80,13,29,0.12)] paper-grain"
        >
          <WashiTape className="absolute -top-2.5 left-8 -rotate-3" variant="dusty" />
          <RibbonBow width={72} className="hidden sm:block absolute -top-4 right-8 rotate-6" />

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-7">
            <div className="lg:max-w-md">
              <p className="text-xs font-medium tracking-[0.16em] text-[#B62842] uppercase">
                Chapter 03 · Our Timeline
              </p>
              <h1 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#500D1D] text-balance">
                {data.page3.heading}
              </h1>
              <p className="mt-2 font-editorial text-lg text-[#75172B]/90">
                Every day with you, written down in our little keepsake book.
              </p>

              {/* Vintage Scrapbook Relationship Timeline: FROM 27 March 2025 3:00 AM IST -> LIFETIME */}
              <div className="mt-5 rounded-xl bg-[#F5EADB]/85 border border-[#75172B]/20 px-4 py-3.5 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="text-left">
                    <span className="block text-[10px] font-semibold tracking-[0.16em] text-[#B62842] uppercase">
                      FROM:
                    </span>
                    <span className="block font-display text-base sm:text-lg font-semibold text-[#500D1D]">
                      27 March 2025
                    </span>
                    <span className="block text-xs font-medium text-[#75172B]/80">
                      3:00 AM IST
                    </span>
                  </div>

                  {/* Decorative Heart Separator */}
                  <div className="flex items-center gap-1.5 text-[#B62842]" aria-hidden="true">
                    <span className="w-5 sm:w-8 h-px bg-[#B62842]/40" />
                    <Heart className="w-4 h-4 fill-current" />
                    <span className="w-5 sm:w-8 h-px bg-[#B62842]/40" />
                  </div>

                  <div className="text-right">
                    <span className="block text-[10px] font-semibold tracking-[0.16em] text-[#B62842] uppercase">
                      TO:
                    </span>
                    <span className="block font-display text-base sm:text-lg font-semibold text-[#500D1D]">
                      LIFETIME ♡
                    </span>
                    <span className="block font-script text-base text-[#75172B]">
                      Always &amp; Forever
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Live Total Days & Detailed Calendar Relationship Counter */}
            <div className="flex flex-col items-center lg:items-end shrink-0">
              {/* Prominent Total Days Banner */}
              <div className="w-full sm:w-auto mb-3.5 px-4 py-2 rounded-xl bg-[#F8E2E6] border border-[#B62842]/30 text-center shadow-xs">
                <p className="font-display text-sm sm:text-base font-bold tracking-[0.1em] text-[#500D1D] tabular-nums">
                  {elapsed.totalDays} DAYS AND COUNTING ♡
                </p>
              </div>

              {/* Prominent Years / Months / Days */}
              <div className="flex items-center justify-center gap-2.5 sm:gap-3.5">
                {[
                  { value: elapsed.years, unit: elapsed.years === 1 ? 'YEAR' : 'YEARS' },
                  { value: elapsed.months, unit: elapsed.months === 1 ? 'MONTH' : 'MONTHS' },
                  { value: elapsed.days, unit: elapsed.days === 1 ? 'DAY' : 'DAYS' },
                ].map((item) => (
                  <div
                    key={item.unit}
                    className="flex flex-col items-center justify-center w-20 sm:w-24 py-3 rounded-xl bg-[#500D1D] text-[#FFF2DF] border border-[#D99BA9]/40 shadow-md"
                  >
                    <span className="font-display text-2xl sm:text-3xl font-bold tabular-nums leading-none">
                      {item.value}
                    </span>
                    <span className="mt-1 text-[10px] tracking-[0.16em] text-[#D99BA9] font-semibold">
                      {item.unit}
                    </span>
                  </div>
                ))}
              </div>

              {/* Smaller Hours / Minutes / Seconds underneath */}
              <div className="mt-2.5 flex items-center justify-center gap-2 sm:gap-3">
                {[
                  { value: padTwo(elapsed.hours), unit: elapsed.hours === 1 ? 'HOUR' : 'HOURS' },
                  { value: padTwo(elapsed.minutes), unit: elapsed.minutes === 1 ? 'MINUTE' : 'MINUTES' },
                  { value: padTwo(elapsed.seconds), unit: elapsed.seconds === 1 ? 'SECOND' : 'SECONDS' },
                ].map((item) => (
                  <div
                    key={item.unit}
                    className="flex flex-col items-center justify-center w-[72px] sm:w-[82px] py-2 rounded-lg bg-[#F5EADB] text-[#500D1D] border border-[#75172B]/25 shadow-xs"
                  >
                    <span className="font-mono text-base sm:text-lg font-bold tabular-nums leading-none">
                      {item.value}
                    </span>
                    <span className="mt-1 text-[9px] tracking-[0.14em] text-[#75172B]/80 font-semibold">
                      {item.unit}
                    </span>
                  </div>
                ))}
              </div>

              {/* Romantic Subtitle */}
              <p className="mt-3 font-script text-xl sm:text-2xl text-[#75172B] text-center lg:text-right">
                And every second is another little part of our story. ♡
              </p>
            </div>
          </div>
        </motion.div>

        {/* Four Decorative Scrapbook Story Cards */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {data.page3.sections.map((section, idx) => {
            const rotations = ['md:-rotate-[0.8deg]', 'md:rotate-[0.7deg]', 'md:rotate-[0.6deg]', 'md:-rotate-[0.7deg]'];
            const bgTones = ['bg-[#FFF2DF]', 'bg-[#F5EADB]', 'bg-[#F5EADB]', 'bg-[#FFF2DF]'];

            return (
              <motion.article
                key={section.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.08 * idx }}
                className={`relative ${bgTones[idx % bgTones.length]} ${rotations[idx % rotations.length]} border border-[#75172B]/20 rounded-xl p-5 sm:p-6 shadow-[0_10px_24px_rgba(22,12,16,0.1)] paper-grain`}
              >
                <WashiTape
                  className={`absolute -top-2.5 ${idx % 2 === 0 ? 'right-6 rotate-3' : 'left-6 -rotate-3'}`}
                  variant={idx % 2 === 0 ? 'gingham' : 'dusty'}
                />

                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <span className="text-[11px] font-semibold tracking-[0.14em] text-[#B62842]">
                      {section.stampLabel}
                    </span>
                    <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#500D1D]">
                      {section.title}
                    </h2>
                  </div>
                  {idx === 0 && <VintageStamp label="US" sublabel="BEGINNING" className="scale-75 origin-top-right -my-2" />}
                </div>

                <p className="font-editorial text-lg leading-relaxed text-[#160C10] whitespace-pre-line">
                  {section.content}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
