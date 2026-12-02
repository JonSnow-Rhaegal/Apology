import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Gift, Heart, Mail, Sparkles, Ticket, X } from 'lucide-react';
import { SurpriseItem } from '../config/scrapbookData';
import { useScrapbook } from '../context/ScrapbookContext';
import { CherrySprig, RibbonBow, WaxSeal } from '../components/ScrapbookDecorations';

export function Page08Surprises() {
  const { data, isEditMode, redeemedIds, toggleRedeem, updateSurprise } = useScrapbook();
  const [activeSurprise, setActiveSurprise] = useState<SurpriseItem | null>(null);

  const getCategoryIcon = (category: SurpriseItem['category']) => {
    switch (category) {
      case 'coupon':
        return <Ticket className="w-5 h-5" />;
      case 'note':
        return <Mail className="w-5 h-5" />;
      case 'promise':
        return <Sparkles className="w-5 h-5" />;
      case 'heart':
        return <Heart className="w-5 h-5 fill-current" />;
      default:
        return <Gift className="w-5 h-5" />;
    }
  };

  const getCardStyle = (category: SurpriseItem['category']) => {
    switch (category) {
      case 'coupon':
        return 'bg-[#FFF2DF] border-2 border-dashed border-[#B62842]/55 text-[#500D1D]';
      case 'note':
        return 'bg-[#F5EADB] border border-[#75172B]/30 text-[#500D1D]';
      case 'promise':
        return 'bg-[#F8E2E6] border border-[#B62842]/35 text-[#500D1D]';
      case 'heart':
        return 'bg-[#75172B] border border-[#D99BA9]/45 text-[#FFF2DF]';
      default:
        return 'bg-[#FFF2DF] border border-[#75172B]/30 text-[#500D1D]';
    }
  };

  const liveActive = activeSurprise
    ? data.page8.surprises.find((s) => s.id === activeSurprise.id) || activeSurprise
    : null;

  return (
    <section className="relative h-full w-full bg-[#500D1D] bg-gingham-burgundy overflow-y-auto scrapbook-scroll-dark px-4 pt-16 pb-24 sm:px-8 sm:pt-20 sm:pb-24">
      <div className="mx-auto w-full max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-2xl mx-auto mb-8"
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#D99BA9] uppercase">
            <CherrySprig size={18} />
            <span>Little Keepsakes</span>
          </div>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#FFF2DF] text-balance">
            {data.page8.heading}
          </h1>
          <p className="mt-2 font-editorial text-lg text-[#F5EADB]/85">{data.page8.subheading}</p>
        </motion.div>

        {/* Interactive Collection of Coupons, Notes, Promises & Hearts */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {data.page8.surprises.map((item, idx) => {
            const isRedeemed = redeemedIds.includes(item.id);
            const isDark = item.category === 'heart';

            return (
              <motion.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06 * idx }}
                whileHover={{ y: -4, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveSurprise(item)}
                className={`relative text-left rounded-2xl p-6 shadow-[0_14px_30px_rgba(22,12,16,0.3)] transition-all cursor-pointer flex flex-col justify-between min-h-[188px] paper-grain ${getCardStyle(
                  item.category
                )}`}
              >
                {item.category === 'surprise' && (
                  <RibbonBow width={58} className="absolute -top-3.5 right-4 rotate-6" />
                )}

                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`text-[10px] font-semibold tracking-[0.16em] uppercase ${
                      isDark ? 'text-[#D99BA9]' : 'text-[#B62842]'
                    }`}
                  >
                    {item.label}
                  </span>
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                      isDark ? 'bg-[#FFF2DF]/15 text-[#FFF2DF]' : 'bg-[#B62842]/10 text-[#B62842]'
                    }`}
                  >
                    {getCategoryIcon(item.category)}
                  </div>
                </div>

                <div className="my-4">
                  <h2 className="font-display text-2xl font-semibold leading-snug">{item.title}</h2>
                  <p
                    className={`mt-1.5 font-editorial text-base ${
                      isDark ? 'text-[#F5EADB]/85' : 'text-[#75172B]/85'
                    }`}
                  >
                    {item.message.trim() ? 'Tap to unfold your surprise ♡' : 'Tap to write or view message'}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-current/10 text-xs font-medium">
                  <span>{isEditMode ? 'Tap to edit' : 'Tap to open'}</span>
                  {item.redeemable && isRedeemed && (
                    <span className="inline-flex items-center gap-1 text-[#B62842]">
                      <Check className="w-3.5 h-3.5" /> Redeemed
                    </span>
                  )}
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Unfolding Surprise / Coupon Modal */}
      <AnimatePresence>
        {liveActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#160C10]/70 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setActiveSurprise(null)}
          >
            <motion.div
              initial={{ scale: 0.88, rotateX: -22, opacity: 0 }}
              animate={{ scale: 1, rotateX: 0, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md bg-[#FFF2DF] border-2 border-[#75172B]/30 rounded-2xl p-6 sm:p-8 shadow-[0_28px_60px_rgba(22,12,16,0.5)] paper-grain"
            >
              <div className="absolute -top-6 left-1/2 -translate-x-1/2">
                <WaxSeal size={52} />
              </div>

              <button
                type="button"
                onClick={() => setActiveSurprise(null)}
                className="absolute top-3 right-3 min-h-[40px] min-w-[40px] rounded-lg flex items-center justify-center text-[#75172B] hover:bg-[#D99BA9]/25 cursor-pointer"
                aria-label="Close surprise"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="pt-4 text-center">
                <span className="text-[11px] font-semibold tracking-[0.16em] text-[#B62842] uppercase">
                  {liveActive.label}
                </span>

                {isEditMode ? (
                  <input
                    type="text"
                    value={liveActive.title}
                    onChange={(e) => updateSurprise(liveActive.id, { title: e.target.value })}
                    className="mt-2 w-full text-center rounded-lg border border-dashed border-[#B62842]/50 bg-white/80 px-3 py-1.5 font-display text-2xl font-semibold text-[#500D1D]"
                  />
                ) : (
                  <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#500D1D]">
                    {liveActive.title}
                  </h2>
                )}
              </div>

              <div className="mt-5 p-4 rounded-xl bg-[#F5EADB] border border-[#75172B]/15">
                {isEditMode ? (
                  <textarea
                    rows={4}
                    value={liveActive.message}
                    onChange={(e) => updateSurprise(liveActive.id, { message: e.target.value })}
                    placeholder={liveActive.placeholderMessage}
                    className="w-full rounded-lg border border-dashed border-[#B62842]/50 bg-white/80 p-3 font-script text-2xl text-[#160C10] focus:outline-none"
                  />
                ) : liveActive.message.trim() ? (
                  <p className="font-script text-2xl sm:text-[26px] leading-relaxed text-[#160C10] text-center whitespace-pre-line">
                    {liveActive.message}
                  </p>
                ) : (
                  <div className="text-center">
                    <p className="font-editorial italic text-base text-[#75172B]/75">
                      {liveActive.placeholderMessage}
                    </p>
                    <textarea
                      rows={3}
                      value={liveActive.message}
                      onChange={(e) => updateSurprise(liveActive.id, { message: e.target.value })}
                      placeholder="Type your personal message right here..."
                      className="mt-3 w-full rounded-lg border border-dashed border-[#B62842]/45 bg-[#FFF2DF] p-2.5 font-script text-xl text-[#160C10] focus:outline-none"
                    />
                  </div>
                )}
              </div>

              <div className="mt-6 flex items-center justify-center gap-3">
                {liveActive.redeemable && (
                  <button
                    type="button"
                    onClick={() => toggleRedeem(liveActive.id)}
                    className={`min-h-[44px] px-5 py-2 rounded-xl text-sm font-semibold transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                      redeemedIds.includes(liveActive.id)
                        ? 'bg-[#D99BA9]/40 text-[#500D1D]'
                        : 'bg-[#B62842] text-[#FFF2DF] hover:bg-[#75172B]'
                    }`}
                  >
                    <Check className="w-4 h-4" />
                    <span>{redeemedIds.includes(liveActive.id) ? 'Redeemed ♡' : 'Redeem Coupon'}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setActiveSurprise(null)}
                  className="min-h-[44px] px-6 py-2 rounded-xl bg-[#500D1D] text-[#FFF2DF] text-sm font-semibold hover:bg-[#75172B] transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
