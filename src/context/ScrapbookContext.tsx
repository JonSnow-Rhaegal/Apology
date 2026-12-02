import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_SCRAPBOOK_DATA,
  PhotoFrame,
  ScrapbookConfig,
  SongTrack,
  SurpriseItem,
} from '../config/scrapbookData';

const STORAGE_KEY = 'cherry_pie_scrapbook_v1';
const REDEEMED_KEY = 'cherry_pie_redeemed_v1';

interface ScrapbookContextValue {
  data: ScrapbookConfig;
  isEditMode: boolean;
  setIsEditMode: (val: boolean) => void;
  redeemedIds: string[];
  toggleRedeem: (id: string) => void;
  updateData: (updater: (prev: ScrapbookConfig) => ScrapbookConfig) => void;
  updateStorySection: (id: string, content: string) => void;
  updateLetter: (field: 'salutation' | 'letterContent' | 'signature', value: string) => void;
  updatePhoto: (id: string, patch: Partial<PhotoFrame>) => void;
  updateReason: (id: number, text: string) => void;
  updateTrack: (id: string, patch: Partial<SongTrack>) => void;
  updateSurprise: (id: string, patch: Partial<SurpriseItem>) => void;
  updatePage9: (patch: Partial<ScrapbookConfig['page9']>) => void;
  importData: (next: ScrapbookConfig) => void;
  resetData: () => void;
  storageWarning: string | null;
  clearStorageWarning: () => void;
}

const ScrapbookContext = createContext<ScrapbookContextValue | null>(null);

function mergeWithDefaults(parsed: Partial<ScrapbookConfig>): ScrapbookConfig {
  return {
    ...DEFAULT_SCRAPBOOK_DATA,
    ...parsed,
    duration: DEFAULT_SCRAPBOOK_DATA.duration,
    page1: { ...DEFAULT_SCRAPBOOK_DATA.page1, ...(parsed.page1 || {}) },
    page2: { ...DEFAULT_SCRAPBOOK_DATA.page2, ...(parsed.page2 || {}) },
    page3: {
      ...DEFAULT_SCRAPBOOK_DATA.page3,
      ...(parsed.page3 || {}),
      sections: parsed.page3?.sections?.length
        ? parsed.page3.sections
        : DEFAULT_SCRAPBOOK_DATA.page3.sections,
    },
    page4: { ...DEFAULT_SCRAPBOOK_DATA.page4, ...(parsed.page4 || {}) },
    page5: {
      ...DEFAULT_SCRAPBOOK_DATA.page5,
      ...(parsed.page5 || {}),
      photos: parsed.page5?.photos?.length
        ? parsed.page5.photos
        : DEFAULT_SCRAPBOOK_DATA.page5.photos,
    },
    page6: {
      ...DEFAULT_SCRAPBOOK_DATA.page6,
      ...(parsed.page6 || {}),
      reasons: parsed.page6?.reasons?.length
        ? parsed.page6.reasons
        : DEFAULT_SCRAPBOOK_DATA.page6.reasons,
    },
    page7: {
      ...DEFAULT_SCRAPBOOK_DATA.page7,
      ...(parsed.page7 || {}),
      tracks: parsed.page7?.tracks?.length
        ? parsed.page7.tracks
        : DEFAULT_SCRAPBOOK_DATA.page7.tracks,
    },
    page8: {
      ...DEFAULT_SCRAPBOOK_DATA.page8,
      ...(parsed.page8 || {}),
      surprises: parsed.page8?.surprises?.length
        ? parsed.page8.surprises
        : DEFAULT_SCRAPBOOK_DATA.page8.surprises,
    },
    page9: { ...DEFAULT_SCRAPBOOK_DATA.page9, ...(parsed.page9 || {}) },
  };
}

export function ScrapbookProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<ScrapbookConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return mergeWithDefaults(JSON.parse(saved));
      }
    } catch {
      // Fallback to default config
    }
    return DEFAULT_SCRAPBOOK_DATA;
  });

  const [redeemedIds, setRedeemedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(REDEEMED_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isEditMode, setIsEditMode] = useState(false);
  const [storageWarning, setStorageWarning] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      setStorageWarning(
        'Browser storage is nearly full (likely from large photos). Export a backup file so your edits are safely saved.'
      );
    }
  }, [data]);

  useEffect(() => {
    try {
      localStorage.setItem(REDEEMED_KEY, JSON.stringify(redeemedIds));
    } catch {
      // ignore
    }
  }, [redeemedIds]);

  const updateData = (updater: (prev: ScrapbookConfig) => ScrapbookConfig) => {
    setData((prev) => updater(prev));
  };

  const toggleRedeem = (id: string) => {
    setRedeemedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const updateStorySection = (id: string, content: string) => {
    updateData((prev) => ({
      ...prev,
      page3: {
        ...prev.page3,
        sections: prev.page3.sections.map((s) => (s.id === id ? { ...s, content } : s)),
      },
    }));
  };

  const updateLetter = (field: 'salutation' | 'letterContent' | 'signature', value: string) => {
    updateData((prev) => ({
      ...prev,
      page4: {
        ...prev.page4,
        [field]: value,
      },
    }));
  };

  const updatePhoto = (id: string, patch: Partial<PhotoFrame>) => {
    updateData((prev) => ({
      ...prev,
      page5: {
        ...prev.page5,
        photos: prev.page5.photos.map((p) => (p.id === id ? { ...p, ...patch } : p)),
      },
    }));
  };

  const updateReason = (id: number, text: string) => {
    updateData((prev) => ({
      ...prev,
      page6: {
        ...prev.page6,
        reasons: prev.page6.reasons.map((r) => (r.id === id ? { ...r, text } : r)),
      },
    }));
  };

  const updateTrack = (id: string, patch: Partial<SongTrack>) => {
    updateData((prev) => ({
      ...prev,
      page7: {
        ...prev.page7,
        tracks: prev.page7.tracks.map((t) => (t.id === id ? { ...t, ...patch } : t)),
      },
    }));
  };

  const updateSurprise = (id: string, patch: Partial<SurpriseItem>) => {
    updateData((prev) => ({
      ...prev,
      page8: {
        ...prev.page8,
        surprises: prev.page8.surprises.map((s) => (s.id === id ? { ...s, ...patch } : s)),
      },
    }));
  };

  const updatePage9 = (patch: Partial<ScrapbookConfig['page9']>) => {
    updateData((prev) => ({
      ...prev,
      page9: { ...prev.page9, ...patch },
    }));
  };

  const importData = (next: ScrapbookConfig) => {
    setData(mergeWithDefaults(next));
  };

  const resetData = () => {
    setData(DEFAULT_SCRAPBOOK_DATA);
    setRedeemedIds([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(REDEEMED_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <ScrapbookContext.Provider
      value={{
        data,
        isEditMode,
        setIsEditMode,
        redeemedIds,
        toggleRedeem,
        updateData,
        updateStorySection,
        updateLetter,
        updatePhoto,
        updateReason,
        updateTrack,
        updateSurprise,
        updatePage9,
        importData,
        resetData,
        storageWarning,
        clearStorageWarning: () => setStorageWarning(null),
      }}
    >
      {children}
    </ScrapbookContext.Provider>
  );
}

export function useScrapbook() {
  const ctx = useContext(ScrapbookContext);
  if (!ctx) throw new Error('useScrapbook must be used inside ScrapbookProvider');
  return ctx;
}
