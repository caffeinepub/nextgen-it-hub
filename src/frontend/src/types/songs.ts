// Song types - defined locally since backend.ts is auto-generated
// These will be synced once the backend is regenerated with Song support

export enum SongStyle {
  bihu = "bihu",
  romantic = "romantic",
  modern = "modern",
  folk = "folk",
  devotional = "devotional",
  patriotic = "patriotic",
  sad = "sad",
  dance = "dance",
  classical = "classical",
  children = "children",
}

export enum SongLanguage {
  assamese = "assamese",
  hindi = "hindi",
  bengali = "bengali",
  bodo = "bodo",
  nepali = "nepali",
  mixed = "mixed",
}

export interface Song {
  id: bigint;
  title: string;
  album: string;
  movie: string;
  year: bigint;
  style: SongStyle;
  language: SongLanguage;
  youtubeId: string;
  duration: string;
}
