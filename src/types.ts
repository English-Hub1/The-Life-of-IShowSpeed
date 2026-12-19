export interface AudiobookPart {
  part: number;
  filename: string;
  rawWords: number;
  kokoroWords: number;
  chapters: string[];
  estMinutesAt085: number;
}

export interface ChapterSummary {
  id: string;
  part: string;
  title: string;
  wordCount: number;
  excerpt: string;
}

export interface ChapterFull {
  id: string;
  part: string | null;
  title: string;
  wordCount: number;
  body: string;
}

export interface BookManifest {
  title: string;
  subtitle: string;
  author: string;
  collection: string;
  license: string;
  totalWords: number;
  totalKokoroWords: number;
  totalChapters: number;
  tts: {
    engine: string;
    voice: string;
    speed: string;
    bitrate: string;
  };
  parts: AudiobookPart[];
  chapters: ChapterSummary[];
}

export type ActiveTab = 'overview' | 'reader' | 'audiobooks' | 'files';

export const COVER_IMAGES = {
  marketing: '/src/assets/images/marketing_cover_ishowspeed_1797657326416.jpg',
  parts: [
    '/src/assets/images/audiobook_cover_part_1_1797657328055.jpg',
    '/src/assets/images/audiobook_cover_part_2_1797657328087.jpg',
    '/src/assets/images/audiobook_cover_part_3_1797657329420.jpg',
    '/src/assets/images/audiobook_cover_part_4_1797657329577.jpg',
  ],
} as const;
