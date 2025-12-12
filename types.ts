export enum Era {
  BAROQUE = "巴洛克时期",
  CLASSICAL = "古典主义时期",
  ROMANTIC = "浪漫主义时期",
  MODERN = "20世纪/现代"
}

export interface Work {
  title: string;
  year?: string;
  description?: string;
  audioSrc?: string; // URL to the audio file
}

export interface Musician {
  id: string;
  name: string;
  originalName: string;
  dates: string;
  era: Era;
  nationality: string;
  instrument: string[];
  image: string;
  shortBio: string;
  fullBio: string;
  famousWorks: Work[];
  quote: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface PlaylistItem {
  work: Work;
  musicianName: string;
  addedAt: number;
}