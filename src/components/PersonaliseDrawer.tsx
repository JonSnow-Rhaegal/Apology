import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Download, FileCode2, Pencil, RotateCcw, Upload, X } from 'lucide-react';
import { useScrapbook } from '../context/ScrapbookContext';

interface PersonaliseDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PersonaliseDrawer({ isOpen, onClose }: PersonaliseDrawerProps) {
  const { data, isEditMode, setIsEditMode, importData, resetData, storageWarning, clearStorageWarning } =
    useScrapbook();
  const [confirmReset, setConfirmReset] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const importInputRef = useRef<HTMLInputElement | null>(null);

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cherry-pie-scrapbook-backup.json';
    a.click();
    URL.revokeObjectURL(url);
    setFeedback('Saved JSON backup file to your device.');
  };

  const handleDownloadTsConfig = () => {
    const tsContent = `import type { ScrapbookConfig } from './types';\nexport type {\n  LoveReason,\n  PhotoFrame,\n  ScrapbookConfig,\n  SongTrack,\n  StorySection,\n  SurpriseCategory,\n  SurpriseItem,\n} from './types';\n\nexport const DEFAULT_SCRAPBOOK_DATA: ScrapbookConfig = ${JSON.stringify(
      data,
      null,
      2
    )};\n`;
    const blob = new Blob([tsContent], { type: 'text/typescript' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'scrapbookData.ts';
    a.click();
    URL.revokeObjectURL(url);
    setFeedback('Downloaded ready-to-use scrapbookData.ts config file.');
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result as string);
        importData(parsed);
        setFeedback('Restored your saved scrapbook words and photos.');
      } catch {
        setFeedback('That file does not look like a valid scrapbook backup JSON.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#160C10]/60 backdrop-blur-xs flex items-end sm:items-center justify-center sm:p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 36, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 36, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-md bg-[#FFF2DF] border border-[#75172B]/25 rounded-t-3xl sm:rounded-2xl p-6 shadow-2xl max-h-[85vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#75172B]/15">
              <div>
                <h2 className="font-display text-xl font-semibold text-[#500D1D]">
                  Personalise Scrapbook
                </h2>
                <p className="text-xs text-[#75172B]/80">
                  Write your own words, upload photos, and export your gift.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[40px] min-w-[40px] rounded-lg flex items-center justify-center text-[#75172B] hover:bg-[#D99BA9]/25 cursor-pointer"
                aria-label="Close personalise panel"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              {/* Toggle Inline Edit Mode */}
              <div className="p-4 rounded-xl bg-[#F5EADB] border border-[#75172B]/15 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[#500D1D]">Inline Editing Mode</p>
                  <p className="text-xs text-[#75172B]/80">
                    {isEditMode
                      ? 'Active — tap any letter, reason, or frame on any page to edit.'
                      : 'Off — viewing as your boyfriend will see it.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsEditMode(!isEditMode)}
                  className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors shrink-0 cursor-pointer ${
                    isEditMode
                      ? 'bg-[#B62842] text-[#FFF2DF]'
                      : 'bg-[#500D1D] text-[#FFF2DF] hover:bg-[#75172B]'
                  }`}
                >
                  {isEditMode ? <Check className="w-4 h-4" /> : <Pencil className="w-4 h-4" />}
                  <span>{isEditMode ? 'Editing On' : 'Turn On'}</span>
                </button>
              </div>

              {/* Export / Import */}
              <div className="p-4 rounded-xl bg-[#F5EADB] border border-[#75172B]/15 space-y-2.5">
                <p className="text-sm font-semibold text-[#500D1D]">Save & Share Backup</p>
                <p className="text-xs text-[#75172B]/80 leading-relaxed">
                  Edits automatically save in this browser. Download a backup or config file before
                  sharing the published site so your words and photos travel with it.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleDownloadJson}
                    className="min-h-[42px] px-3 py-2 rounded-xl bg-[#FFF2DF] border border-[#75172B]/25 text-[#500D1D] text-xs font-semibold hover:bg-white inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Save JSON Backup</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => importInputRef.current?.click()}
                    className="min-h-[42px] px-3 py-2 rounded-xl bg-[#FFF2DF] border border-[#75172B]/25 text-[#500D1D] text-xs font-semibold hover:bg-white inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Load JSON Backup</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleDownloadTsConfig}
                  className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-[#75172B] text-[#FFF2DF] text-xs font-semibold hover:bg-[#B62842] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <FileCode2 className="w-4 h-4" />
                  <span>Export Config (scrapbookData.ts)</span>
                </button>

                <input
                  ref={importInputRef}
                  type="file"
                  accept="application/json"
                  onChange={handleImportJson}
                  className="hidden"
                />
              </div>

              {storageWarning && (
                <div className="p-3 rounded-xl bg-[#B62842]/10 border border-[#B62842]/30 text-xs text-[#75172B] flex items-start justify-between gap-2">
                  <span>{storageWarning}</span>
                  <button
                    type="button"
                    onClick={clearStorageWarning}
                    className="font-semibold underline shrink-0 cursor-pointer"
                  >
                    Dismiss
                  </button>
                </div>
              )}

              {feedback && (
                <p className="text-xs font-medium text-[#500D1D] bg-[#D99BA9]/30 px-3 py-2 rounded-lg">
                  {feedback}
                </p>
              )}

              {/* Reset Option */}
              <div className="pt-2 border-t border-[#75172B]/15 flex items-center justify-between">
                {confirmReset ? (
                  <div className="flex items-center gap-2 w-full justify-between">
                    <span className="text-xs text-[#B62842] font-medium">Clear all edits?</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setConfirmReset(false)}
                        className="min-h-[38px] px-3 py-1 rounded-lg text-xs text-[#75172B] hover:bg-[#F5EADB] cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          resetData();
                          setConfirmReset(false);
                          setFeedback('Reset back to blank placeholders.');
                        }}
                        className="min-h-[38px] px-3 py-1 rounded-lg bg-[#B62842] text-[#FFF2DF] text-xs font-semibold cursor-pointer"
                      >
                        Confirm Reset
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-medium text-[#B62842] hover:bg-[#B62842]/10 inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset All Custom Edits</span>
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
