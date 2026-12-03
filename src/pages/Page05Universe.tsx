import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { PhotoFrame } from '../config/scrapbookData';
import { useScrapbook } from '../context/ScrapbookContext';
import { CherrySprig, WashiTape } from '../components/ScrapbookDecorations';

export function Page05Universe() {
  const { data } = useScrapbook();
  const [lightboxPhoto, setLightboxPhoto] = useState<PhotoFrame | null>(null);

  const polaroids = data.page5.photos.filter((p) => p.frameType === 'polaroid');
  const filmFrames = data.page5.photos.filter((p) => p.frameType === 'film');

  return (
    <section className="relative h-full w-full bg-gingham-cream overflow-y-auto scrapbook-scroll px-4 pt-16 pb-24 sm:px-8 sm:pt-20 sm:pb-24">
      <div className="mx-auto w-full max-w-5xl">
        {/* Album Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-2xl mx-auto mb-8"
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#B62842] uppercase">
            <CherrySprig size={18} />
            <span>Our Little Universe</span>
          </div>
          <h1 className="mt-1.5 font-display text-2xl sm:text-4xl font-semibold text-[#500D1D] text-balance">
            {data.page5.heading}
          </h1>
          <p className="mt-2 font-editorial text-lg text-[#75172B]/85">{data.page5.subheading}</p>
        </motion.div>

        {/* Polaroid Scrapbook Board (5 frames) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 items-start">
          {polaroids.map((photo, idx) => {
            const aspectClass =
              photo.size === 'lg' ? 'aspect-[4/4.3]' : photo.size === 'md' ? 'aspect-square' : 'aspect-[4/3.6]';

            return (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06 * idx }}
                whileHover={{ scale: 1.025, rotate: 0 }}
                style={{ rotate: `${photo.rotation}deg` }}
                className="relative bg-[#FFFDF8] p-3.5 pb-5 rounded-sm border border-[#75172B]/15 shadow-[0_14px_30px_rgba(22,12,16,0.16)] transition-shadow hover:shadow-[0_20px_40px_rgba(80,13,29,0.22)]"
              >
                <WashiTape
                  variant={idx % 2 === 0 ? 'dusty' : 'wine'}
                  className="absolute -top-3 left-1/2 -translate-x-1/2 -rotate-2 z-10"
                />

                <button
                  type="button"
                  onClick={() => setLightboxPhoto(photo)}
                  className={`group relative w-full ${aspectClass} overflow-hidden bg-[#F5EADB] border border-[#75172B]/15 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-[#75172B] cursor-pointer`}
                >
                  <img
                    src={photo.imageUrl}
                    alt={photo.caption}
                    className="w-full h-full object-cover object-[50%_22%] transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>

                <p className="mt-3 px-1 font-script text-xl leading-snug text-[#500D1D] text-center">
                  {photo.caption}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Vintage 35mm Burgundy Film Strip (4 additional frames = 9 total) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28 }}
          className="mt-10 bg-[#160C10] rounded-xl p-4 sm:p-5 shadow-[0_18px_38px_rgba(22,12,16,0.3)] border border-[#75172B]/50"
        >
          {/* Top film sprocket holes */}
          <div className="flex justify-between gap-2 mb-3 px-1" aria-hidden="true">
            {Array.from({ length: 16 }).map((_, i) => (
              <span key={i} className="w-3 h-2 rounded-[2px] bg-[#FFF2DF]/20" />
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filmFrames.map((frame) => (
              <div key={frame.id} className="flex flex-col">
                <button
                  type="button"
                  onClick={() => setLightboxPhoto(frame)}
                  className="group relative aspect-[4/3] w-full rounded-sm overflow-hidden bg-[#2B171D] border border-[#FFF2DF]/15 flex items-center justify-center cursor-pointer"
                >
                  <img
                    src={frame.imageUrl}
                    alt={frame.caption}
                    className="w-full h-full object-cover object-[50%_24%] group-hover:scale-105 transition-transform duration-300"
                  />
                </button>
                <p className="mt-2 text-left font-script text-lg leading-snug text-[#FFF2DF]/90">
                  {frame.caption}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom film sprocket holes */}
          <div className="flex justify-between gap-2 mt-3 px-1" aria-hidden="true">
            {Array.from({ length: 16 }).map((_, i) => (
              <span key={i} className="w-3 h-2 rounded-[2px] bg-[#FFF2DF]/20" />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Lightbox Viewer */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#160C10]/85 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLightboxPhoto(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full bg-[#FFFDF8] p-4 pb-6 rounded-md shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-[#500D1D] text-[#FFF2DF] flex items-center justify-center shadow-lg hover:bg-[#B62842] cursor-pointer"
                aria-label="Close photo"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={lightboxPhoto.imageUrl}
                alt={lightboxPhoto.caption}
                className="w-full max-h-[65vh] object-contain bg-[#F5EADB] rounded-xs"
              />
              <p className="mt-3 text-center font-script text-2xl leading-snug text-[#500D1D]">
                {lightboxPhoto.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
