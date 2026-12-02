import { motion } from 'motion/react';
import { EditableField } from '../components/EditableField';
import { RibbonBow, VintageStamp, WashiTape } from '../components/ScrapbookDecorations';
import { useScrapbook } from '../context/ScrapbookContext';

export function Page03OurStory() {
  const { data, updateStorySection } = useScrapbook();
  const { years, months, days } = data.duration;

  return (
    <section className="relative h-full w-full bg-gingham-cream overflow-y-auto scrapbook-scroll px-4 pt-16 pb-24 sm:px-8 sm:pt-20 sm:pb-24">
      <div className="mx-auto w-full max-w-5xl">
        {/* Scrapbook Spread Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="relative bg-[#FFF2DF] border border-[#75172B]/20 rounded-2xl px-6 py-7 sm:px-10 sm:py-8 shadow-[0_14px_34px_rgba(80,13,29,0.12)] paper-grain"
        >
          <WashiTape className="absolute -top-2.5 left-8 -rotate-3" variant="dusty" />
          <RibbonBow width={72} className="hidden sm:block absolute -top-4 right-8 rotate-6" />

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] text-[#B62842] uppercase">
                Chapter 03 · Our Timeline
              </p>
              <h1 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#500D1D] text-balance">
                {data.page3.heading}
              </h1>
              <p className="mt-2 font-editorial text-lg text-[#75172B]/90">
                Every day with you, written down in our little keepsake book.
              </p>
            </div>

            {/* Exact Relationship Duration Display */}
            <div className="flex items-center gap-3 sm:gap-4 shrink-0 self-start md:self-center">
              {[
                { value: years, unit: years === 1 ? 'YEAR' : 'YEARS' },
                { value: months, unit: months === 1 ? 'MONTH' : 'MONTHS' },
                { value: days, unit: days === 1 ? 'DAY' : 'DAYS' },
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

                <div className="font-editorial text-lg leading-relaxed text-[#160C10]">
                  <EditableField
                    value={section.content}
                    placeholder={section.placeholder}
                    onChange={(next) => updateStorySection(section.id, next)}
                    multiline
                    rows={4}
                    ariaLabel={section.title}
                    inputClassName="font-editorial text-lg leading-relaxed"
                  />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
