import { motion } from 'motion/react';
import { EditableField } from '../components/EditableField';
import { CherrySprig, WashiTape } from '../components/ScrapbookDecorations';
import { useScrapbook } from '../context/ScrapbookContext';

export function Page06Reasons() {
  const { data, updateReason } = useScrapbook();

  const accentCardStyles: Record<string, string> = {
    cream: 'bg-[#FFF2DF] border-[#75172B]/20',
    ivory: 'bg-[#F5EADB] border-[#75172B]/20',
    dusty: 'bg-[#F8E2E6] border-[#B62842]/25',
    gingham: 'bg-gingham-dusty border-[#75172B]/25',
  };

  const rotations = [
    'md:-rotate-[1deg]',
    'md:rotate-[0.9deg]',
    'md:-rotate-[0.6deg]',
    'md:rotate-[1.1deg]',
    'md:-rotate-[0.8deg]',
    'md:rotate-[0.6deg]',
    'md:-rotate-[1.1deg]',
    'md:rotate-[0.8deg]',
    'md:-rotate-[0.5deg]',
    'md:rotate-[1deg]',
  ];

  return (
    <section className="relative h-full w-full bg-[#500D1D] bg-gingham-burgundy overflow-y-auto scrapbook-scroll-dark px-4 pt-16 pb-24 sm:px-8 sm:pt-20 sm:pb-24">
      <div className="mx-auto w-full max-w-5xl">
        {/* Journal Heading */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-2xl mx-auto mb-8"
        >
          <p className="text-xs font-semibold tracking-[0.18em] text-[#D99BA9] uppercase">
            Vintage Journal · Page 06
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#FFF2DF] text-balance">
            {data.page6.heading}
          </h1>
          <p className="mt-2 font-editorial text-lg text-[#F5EADB]/85">{data.page6.subheading}</p>
        </motion.div>

        {/* 10 Individual Handwritten Note Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-5">
          {data.page6.reasons.map((reason, idx) => (
            <motion.article
              key={reason.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.04 * idx }}
              className={`relative rounded-xl border p-5 shadow-[0_12px_26px_rgba(22,12,16,0.28)] paper-grain ${
                accentCardStyles[reason.accent] || accentCardStyles.cream
              } ${rotations[idx % rotations.length]}`}
            >
              {idx % 3 === 0 && (
                <WashiTape
                  variant={idx % 2 === 0 ? 'dusty' : 'gingham'}
                  className="absolute -top-2.5 right-6 rotate-3"
                />
              )}

              <div className="flex items-start gap-3.5">
                {/* Number & Heart / Cherry Stamp */}
                <div className="flex flex-col items-center shrink-0 pt-0.5">
                  <span className="font-display text-xl font-bold tabular-nums text-[#75172B]">
                    {String(reason.id).padStart(2, '0')}
                  </span>
                  {idx % 2 === 0 ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="#B62842" className="mt-1" aria-hidden="true">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  ) : (
                    <CherrySprig size={18} className="mt-0.5" />
                  )}
                </div>

                {/* Editable Reason Content */}
                <div className="flex-1 min-w-0 font-editorial text-lg leading-relaxed text-[#160C10]">
                  <EditableField
                    value={reason.text}
                    placeholder={reason.placeholder}
                    onChange={(next) => updateReason(reason.id, next)}
                    multiline
                    rows={2}
                    ariaLabel={`Reason number ${reason.id}`}
                    inputClassName="font-editorial text-lg"
                  />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
