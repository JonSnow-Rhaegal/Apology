export interface StorySection {
  id: string;
  title: string;
  stampLabel: string;
  placeholder: string;
  content: string;
}

export interface PhotoFrame {
  id: string;
  frameType: 'polaroid' | 'film';
  size: 'sm' | 'md' | 'lg';
  rotation: number;
  imageUrl: string;
  caption: string;
  placeholderCaption: string;
}

export interface LoveReason {
  id: number;
  text: string;
  placeholder: string;
  accent: 'cream' | 'ivory' | 'dusty' | 'gingham';
}

export interface SongTrack {
  id: string;
  title: string;
  artist: string;
  note: string;
  audioUrl: string; // Direct MP3/WAV/M4A URL, uploaded audio Data URL, or Spotify/YouTube link
}

export type SurpriseCategory = 'coupon' | 'note' | 'promise' | 'heart' | 'surprise';

export interface SurpriseItem {
  id: string;
  category: SurpriseCategory;
  label: string;
  title: string;
  message: string;
  placeholderMessage: string;
  redeemable?: boolean;
}

export interface ScrapbookConfig {
  boyfriendName: string;
  duration: {
    years: number;
    months: number;
    days: number;
  };
  page1: {
    title: string;
    subtitle: string;
    noResponses: string[];
  };
  page2: {
    greeting: string;
    headline: string;
    message: string;
    ctaLabel: string;
  };
  page3: {
    heading: string;
    sections: StorySection[];
  };
  page4: {
    heading: string;
    salutation: string;
    letterPlaceholder: string;
    letterContent: string;
    signature: string;
  };
  page5: {
    heading: string;
    subheading: string;
    photos: PhotoFrame[];
  };
  page6: {
    heading: string;
    subheading: string;
    reasons: LoveReason[];
  };
  page7: {
    heading: string;
    subheading: string;
    tracks: SongTrack[];
  };
  page8: {
    heading: string;
    subheading: string;
    surprises: SurpriseItem[];
  };
  page9: {
    heading: string;
    mainMessage: string;
    closingLine: string;
    signature: string;
  };
}
