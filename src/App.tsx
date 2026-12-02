import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BookOpen, ChevronLeft, ChevronRight, Home, Pencil, X } from 'lucide-react';
import { ScrapbookProvider, useScrapbook } from './context/ScrapbookContext';
import { PersonaliseDrawer } from './components/PersonaliseDrawer';
import { Page01Envelope } from './pages/Page01Envelope';
import { Page02CherryPie } from './pages/Page02CherryPie';
import { Page03OurStory } from './pages/Page03OurStory';
import { Page04Letter } from './pages/Page04Letter';
import { Page05Universe } from './pages/Page05Universe';
import { Page06Reasons } from './pages/Page06Reasons';
import { Page07Songs } from './pages/Page07Songs';
import { Page08Surprises } from './pages/Page08Surprises';
import { Page09FinalLetter } from './pages/Page09FinalLetter';

const TOTAL_PAGES = 9;

const PAGE_META = [
  { num: 1, title: 'The Mysterious Letter', dark: false },
  { num: 2, title: 'Meet Your Cherry Pie', dark: true },
  { num: 3, title: 'Our Little Story', dark: false },
  { num: 4, title: 'A Letter to You', dark: true },
  { num: 5, title: 'Our Little Universe', dark: false },
  { num: 6, title: '10 Things I Love', dark: true },
  { num: 7, title: 'Songs for You', dark: false },
  { num: 8, title: 'Little Surprises', dark: true },
  { num: 9, title: 'One Last Thing', dark: true },
];

const pageVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '8%' : '-8%',
    opacity: 0,
    scale: 0.985,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? '-8%' : '8%',
    opacity: 0,
    scale: 0.985,
  }),
};

function ScrapbookShell() {
  const { isEditMode } = useScrapbook();
  const [currentPage, setCurrentPage] = useState(1);
  const [direction, setDirection] = useState(1);
  const [indexOpen, setIndexOpen] = useState(false);
  const [personaliseOpen, setPersonaliseOpen] = useState(false);

  const goToPage = useCallback(
    (nextPage: number) => {
      const clamped = Math.max(1, Math.min(TOTAL_PAGES, nextPage));
      if (clamped === currentPage) return;
      setDirection(clamped > currentPage ? 1 : -1);
      setCurrentPage(clamped);
      setIndexOpen(false);
    },
    [currentPage]
  );

  const handleNext = useCallback(() => {
    if (currentPage < TOTAL_PAGES) goToPage(currentPage + 1);
  }, [currentPage, goToPage]);

  const handlePrev = useCallback(() => {
    if (currentPage > 1) goToPage(currentPage - 1);
  }, [currentPage, goToPage]);

  // Keyboard arrow navigation when not typing
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev]);

  const activeMeta = PAGE_META[currentPage - 1];
  const isDarkPage = activeMeta.dark;

  return (
    <div className="relative h-[100dvh] w-screen overflow-hidden select-text">
      {/* Minimal Top Bar (Compact <= 48px) */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 h-11 sm:h-12 px-3 sm:px-6 flex items-center justify-between backdrop-blur-md transition-colors duration-300 ${
          isDarkPage
            ? 'bg-[#500D1D]/75 text-[#FFF2DF] border-b border-[#FFF2DF]/10'
            : 'bg-[#FFF2DF]/80 text-[#500D1D] border-b border-[#75172B]/12'
        }`}
      >
        {/* Left: Home & Chapter Index */}
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={() => goToPage(1)}
            aria-label="Go to Page 01"
            className={`min-h-[40px] min-w-[40px] rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
              isDarkPage ? 'hover:bg-[#FFF2DF]/10' : 'hover:bg-[#75172B]/10'
            }`}
          >
            <Home className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setIndexOpen(true)}
            className={`min-h-[40px] px-2.5 rounded-lg inline-flex items-center gap-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              isDarkPage ? 'hover:bg-[#FFF2DF]/10' : 'hover:bg-[#75172B]/10'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{activeMeta.title}</span>
            <span className="sm:hidden">Chapters</span>
          </button>
        </div>

        {/* Center: Subtle Progress Indicator (01 / 09) */}
        <div className="font-mono text-xs font-semibold tabular-nums tracking-widest opacity-85">
          {String(currentPage).padStart(2, '0')} / {String(TOTAL_PAGES).padStart(2, '0')}
        </div>

        {/* Right: Single Primary Utility Action (Personalise) */}
        <button
          type="button"
          onClick={() => setPersonaliseOpen(true)}
          className={`min-h-[40px] px-3 rounded-lg inline-flex items-center gap-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            isEditMode
              ? 'bg-[#B62842] text-[#FFF2DF]'
              : isDarkPage
              ? 'hover:bg-[#FFF2DF]/10 text-[#FFF2DF]'
              : 'hover:bg-[#75172B]/10 text-[#500D1D]'
          }`}
        >
          <Pencil className="w-3.5 h-3.5" />
          <span>{isEditMode ? 'Editing' : 'Personalise'}</span>
        </button>
      </header>

      {/* Main Single-Page Viewport Stage */}
      <main className="relative h-full w-full overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentPage}
            custom={direction}
            variants={pageVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="h-full w-full"
          >
            {currentPage === 1 && <Page01Envelope onOpenNext={() => goToPage(2)} />}
            {currentPage === 2 && <Page02CherryPie onNext={() => goToPage(3)} />}
            {currentPage === 3 && <Page03OurStory />}
            {currentPage === 4 && <Page04Letter />}
            {currentPage === 5 && <Page05Universe />}
            {currentPage === 6 && <Page06Reasons />}
            {currentPage === 7 && <Page07Songs />}
            {currentPage === 8 && <Page08Surprises />}
            {currentPage === 9 && <Page09FinalLetter onRestart={() => goToPage(1)} />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Compact Bottom Navigation Bar (Pages 02–09) */}
      {currentPage > 1 && (
        <nav
          aria-label="Page navigation"
          className={`fixed bottom-0 left-0 right-0 z-40 h-12 sm:h-14 px-3 sm:px-6 flex items-center justify-between backdrop-blur-md transition-colors duration-300 ${
            isDarkPage
              ? 'bg-[#500D1D]/80 text-[#FFF2DF] border-t border-[#FFF2DF]/10'
              : 'bg-[#FFF2DF]/85 text-[#500D1D] border-t border-[#75172B]/12'
          }`}
        >
          <button
            type="button"
            onClick={handlePrev}
            className={`min-h-[44px] px-3 sm:px-4 rounded-xl inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
              isDarkPage ? 'hover:bg-[#FFF2DF]/10' : 'hover:bg-[#75172B]/10'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          {/* Interactive Page Progress Dots */}
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Jump to page">
            {PAGE_META.map((page) => {
              const active = page.num === currentPage;
              return (
                <button
                  key={page.num}
                  type="button"
                  onClick={() => goToPage(page.num)}
                  aria-label={`Page ${page.num}: ${page.title}`}
                  aria-current={active ? 'page' : undefined}
                  className="p-1.5 cursor-pointer flex items-center justify-center"
                >
                  <span
                    className={`block rounded-full transition-all ${
                      active
                        ? `w-5 h-2 ${isDarkPage ? 'bg-[#FFF2DF]' : 'bg-[#75172B]'}`
                        : `w-2 h-2 ${isDarkPage ? 'bg-[#FFF2DF]/30 hover:bg-[#FFF2DF]/60' : 'bg-[#75172B]/25 hover:bg-[#75172B]/55'}`
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {currentPage < TOTAL_PAGES ? (
            <button
              type="button"
              onClick={handleNext}
              className={`min-h-[44px] px-4 sm:px-5 rounded-xl inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                isDarkPage
                  ? 'bg-[#FFF2DF] text-[#500D1D] hover:bg-[#F5EADB]'
                  : 'bg-[#75172B] text-[#FFF2DF] hover:bg-[#B62842]'
              }`}
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => goToPage(1)}
              className="min-h-[44px] px-4 rounded-xl inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium bg-[#FFF2DF]/15 text-[#FFF2DF] hover:bg-[#FFF2DF]/25 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Home className="w-4 h-4" />
              <span>Start</span>
            </button>
          )}
        </nav>
      )}

      {/* Chapter Index Drawer */}
      <AnimatePresence>
        {indexOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#160C10]/65 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setIndexOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[#FFF2DF] border border-[#75172B]/25 rounded-2xl p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#75172B]/15">
                <h2 className="font-display text-2xl font-semibold text-[#500D1D]">
                  Scrapbook Chapters
                </h2>
                <button
                  type="button"
                  onClick={() => setIndexOpen(false)}
                  className="min-h-[40px] min-w-[40px] rounded-lg flex items-center justify-center text-[#75172B] hover:bg-[#D99BA9]/25 cursor-pointer"
                  aria-label="Close chapters"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-4 space-y-1.5 max-h-[65vh] overflow-y-auto scrapbook-scroll">
                {PAGE_META.map((page) => {
                  const active = page.num === currentPage;
                  return (
                    <button
                      key={page.num}
                      type="button"
                      onClick={() => goToPage(page.num)}
                      className={`w-full min-h-[46px] px-4 py-2.5 rounded-xl flex items-center justify-between text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#500D1D] text-[#FFF2DF]'
                          : 'bg-[#F5EADB] text-[#500D1D] hover:bg-[#D99BA9]/25'
                      }`}
                    >
                      <span className="font-display text-base font-medium">{page.title}</span>
                      <span className="font-mono text-xs tabular-nums opacity-75">
                        {String(page.num).padStart(2, '0')} / 09
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Personalise Studio Drawer */}
      <PersonaliseDrawer isOpen={personaliseOpen} onClose={() => setPersonaliseOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <ScrapbookProvider>
      <ScrapbookShell />
    </ScrapbookProvider>
  );
}
