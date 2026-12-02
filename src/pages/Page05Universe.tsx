import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Camera, ImagePlus, Trash2, X } from 'lucide-react';
import { PhotoFrame } from '../config/scrapbookData';
import { useScrapbook } from '../context/ScrapbookContext';
import { compressImageFile } from '../utils/imageHelper';
import { CherrySprig, WashiTape } from '../components/ScrapbookDecorations';

export function Page05Universe() {
  const { data, isEditMode, updatePhoto } = useScrapbook();
  const [editingPhoto, setEditingPhoto] = useState<PhotoFrame | null>(null);
  const [lightboxPhoto, setLightboxPhoto] = useState<PhotoFrame | null>(null);
  const [urlDraft, setUrlDraft] = useState('');
  const [captionDraft, setCaptionDraft] = useState('');
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [brokenIds, setBrokenIds] = useState<Record<string, boolean>>({});
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const polaroids = data.page5.photos.filter((p) => p.frameType === 'polaroid');
  const filmFrames = data.page5.photos.filter((p) => p.frameType === 'film');

  const openEditor = (photo: PhotoFrame) => {
    setEditingPhoto(photo);
    setUrlDraft(photo.imageUrl.startsWith('data:') ? '' : photo.imageUrl);
    setCaptionDraft(photo.caption);
    setUploadError(null);
  };

  const handleFrameClick = (photo: PhotoFrame) => {
    if (isEditMode || !photo.imageUrl) {
      openEditor(photo);
    } else {
      setLightboxPhoto(photo);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingPhoto) return;
    setUploadError(null);
    try {
      const compressed = await compressImageFile(file, 1000, 0.82);
      setBrokenIds((prev) => ({ ...prev, [editingPhoto.id]: false }));
      updatePhoto(editingPhoto.id, { imageUrl: compressed });
      setEditingPhoto((prev) => (prev ? { ...prev, imageUrl: compressed } : null));
    } catch {
      setUploadError('Could not process that image. Please try a JPG or PNG file.');
    }
    e.target.value = '';
  };

  const handleSaveEditor = () => {
    if (!editingPhoto) return;
    const patch: Partial<PhotoFrame> = { caption: captionDraft };
    if (urlDraft.trim()) {
      patch.imageUrl = urlDraft.trim();
      setBrokenIds((prev) => ({ ...prev, [editingPhoto.id]: false }));
    }
    updatePhoto(editingPhoto.id, patch);
    setEditingPhoto(null);
  };

  const handleClearPhoto = () => {
    if (!editingPhoto) return;
    updatePhoto(editingPhoto.id, { imageUrl: '' });
    setUrlDraft('');
    setEditingPhoto((prev) => (prev ? { ...prev, imageUrl: '' } : null));
  };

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

        {/* Polaroid Scrapbook Board (5 varied frames) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 items-center">
          {polaroids.map((photo, idx) => {
            const hasImage = Boolean(photo.imageUrl) && !brokenIds[photo.id];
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
                className={`relative bg-[#FFFDF8] p-3.5 pb-5 rounded-sm border border-[#75172B]/15 shadow-[0_14px_30px_rgba(22,12,16,0.16)] transition-shadow hover:shadow-[0_20px_40px_rgba(80,13,29,0.22)] ${
                  idx === 0 ? 'lg:col-span-1' : ''
                }`}
              >
                <WashiTape
                  variant={idx % 2 === 0 ? 'dusty' : 'wine'}
                  className="absolute -top-3 left-1/2 -translate-x-1/2 -rotate-2 z-10"
                />

                <button
                  type="button"
                  onClick={() => handleFrameClick(photo)}
                  className={`group relative w-full ${aspectClass} overflow-hidden bg-[#F5EADB] border border-[#75172B]/15 flex flex-col items-center justify-center text-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#75172B]`}
                >
                  {hasImage ? (
                    <>
                      <img
                        src={photo.imageUrl}
                        alt={photo.caption || photo.placeholderCaption}
                        referrerPolicy="no-referrer"
                        onError={() => setBrokenIds((prev) => ({ ...prev, [photo.id]: true }))}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      {isEditMode && (
                        <div className="absolute inset-0 bg-[#160C10]/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="px-3 py-1.5 rounded-lg bg-[#FFF2DF] text-[#500D1D] text-xs font-semibold inline-flex items-center gap-1.5">
                            <Camera className="w-3.5 h-3.5" /> Replace photo
                          </span>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="p-4 flex flex-col items-center justify-center gap-2 text-[#75172B]/70 group-hover:text-[#500D1D] transition-colors">
                      <div className="w-11 h-11 rounded-full bg-[#FFF2DF] border border-[#D99BA9] flex items-center justify-center shadow-xs">
                        <ImagePlus className="w-5 h-5 text-[#B62842]" />
                      </div>
                      <span className="text-xs font-medium tracking-wide">Tap to add your photo</span>
                    </div>
                  )}
                </button>

                <div className="mt-3 px-1 flex items-center justify-between gap-2">
                  <p className="font-script text-xl text-[#500D1D] truncate">
                    {photo.caption || <span className="text-[#75172B]/45">{photo.placeholderCaption}</span>}
                  </p>
                  <button
                    type="button"
                    onClick={() => openEditor(photo)}
                    className="min-h-[36px] px-2 text-[11px] font-medium text-[#B62842] hover:underline shrink-0 cursor-pointer"
                  >
                    Edit
                  </button>
                </div>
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

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {filmFrames.map((frame) => {
              const hasImage = Boolean(frame.imageUrl) && !brokenIds[frame.id];
              return (
                <div key={frame.id} className="flex flex-col">
                  <button
                    type="button"
                    onClick={() => handleFrameClick(frame)}
                    className="group relative aspect-[4/3] w-full rounded-sm overflow-hidden bg-[#2B171D] border border-[#FFF2DF]/15 flex flex-col items-center justify-center cursor-pointer"
                  >
                    {hasImage ? (
                      <img
                        src={frame.imageUrl}
                        alt={frame.caption || frame.placeholderCaption}
                        referrerPolicy="no-referrer"
                        onError={() => setBrokenIds((prev) => ({ ...prev, [frame.id]: true }))}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="flex flex-col items-center gap-1.5 text-[#D99BA9]/75 group-hover:text-[#FFF2DF] transition-colors px-2 text-center">
                        <ImagePlus className="w-5 h-5" />
                        <span className="text-[11px] font-medium">Add Film Photo</span>
                      </div>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => openEditor(frame)}
                    className="mt-1.5 text-left font-script text-lg text-[#FFF2DF]/85 hover:text-[#D99BA9] truncate cursor-pointer"
                  >
                    {frame.caption || frame.placeholderCaption}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Bottom film sprocket holes */}
          <div className="flex justify-between gap-2 mt-3 px-1" aria-hidden="true">
            {Array.from({ length: 16 }).map((_, i) => (
              <span key={i} className="w-3 h-2 rounded-[2px] bg-[#FFF2DF]/20" />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Hidden file input for photo upload */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Photo Upload & Caption Modal */}
      <AnimatePresence>
        {editingPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#160C10]/65 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setEditingPhoto(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[#FFF2DF] border border-[#75172B]/25 rounded-2xl p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-xl font-semibold text-[#500D1D]">
                  Personalise Photo Frame
                </h2>
                <button
                  type="button"
                  onClick={() => setEditingPhoto(null)}
                  className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-[#75172B] hover:bg-[#D99BA9]/25 cursor-pointer"
                  aria-label="Close photo editor"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#75172B] text-[#FFF2DF] font-medium text-sm hover:bg-[#B62842] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Camera className="w-4 h-4" />
                    <span>{editingPhoto.imageUrl ? 'Upload New Photo from Device' : 'Choose Photo from Device'}</span>
                  </button>
                  {uploadError && <p className="mt-1.5 text-xs text-[#B62842]">{uploadError}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#75172B] mb-1">
                    Or paste an image URL
                  </label>
                  <input
                    type="url"
                    value={urlDraft}
                    onChange={(e) => setUrlDraft(e.target.value)}
                    placeholder="https://..."
                    className="w-full rounded-lg border border-[#75172B]/25 bg-white/80 px-3 py-2 text-sm text-[#160C10] focus:border-[#75172B] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#75172B] mb-1">
                    Handwritten Caption
                  </label>
                  <input
                    type="text"
                    value={captionDraft}
                    onChange={(e) => setCaptionDraft(e.target.value)}
                    placeholder={editingPhoto.placeholderCaption}
                    className="w-full rounded-lg border border-[#75172B]/25 bg-white/80 px-3 py-2 text-base font-script text-[#500D1D] focus:border-[#75172B] focus:outline-none"
                  />
                </div>

                <div className="flex items-center justify-between gap-3 pt-2">
                  {editingPhoto.imageUrl ? (
                    <button
                      type="button"
                      onClick={handleClearPhoto}
                      className="min-h-[44px] px-3 py-2 rounded-lg text-xs font-medium text-[#B62842] hover:bg-[#B62842]/10 inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" /> Remove Photo
                    </button>
                  ) : (
                    <span />
                  )}
                  <button
                    type="button"
                    onClick={handleSaveEditor}
                    className="min-h-[44px] px-6 py-2 rounded-xl bg-[#500D1D] text-[#FFF2DF] text-sm font-semibold hover:bg-[#75172B] cursor-pointer"
                  >
                    Save Frame
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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
                alt={lightboxPhoto.caption || lightboxPhoto.placeholderCaption}
                referrerPolicy="no-referrer"
                className="w-full max-h-[65vh] object-contain bg-[#F5EADB] rounded-xs"
              />
              <p className="mt-3 text-center font-script text-2xl text-[#500D1D]">
                {lightboxPhoto.caption || lightboxPhoto.placeholderCaption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
