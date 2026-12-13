export type ModuleIcon = "foundation" | "worship" | "manhaj" | "shield" | "character";

export interface ContentSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  /** Vurğulanmış bölmədə göstərilən gündəlik tətbiq. */
  takeaway?: string;
}

export interface QuranProof {
  arabic: string;
  translation: string;
  reference: string; // Məsələn: "Zariyat surəsi, 51:56"
}

export interface HadithProof {
  text: string;
  reference: string; // Məsələn: "Səhih əl-Buxari, 2856; Səhih Muslim, 30"
}

export interface ScholarQuote {
  quote: string;
  scholar: string;
  source: string;
}

export interface Evidence {
  quran: QuranProof;
  hadith: HadithProof;
  scholar: ScholarQuote;
}

export interface QuizQuestion {
  question: string;
  options: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  summary: string;
  readingTime: string;
  xpReward: number;
  content: ContentSection[];
  evidence: Evidence;
  quiz: QuizQuestion[]; // 5 sual
}

export interface Module {
  id: string;
  slug: string;
  order: number;
  title: string;
  subtitle: string;
  description: string;
  icon: ModuleIcon;
  lessons: Lesson[];
}

export const PASS_MARK = 0.8; // 5 sualdan 4 düzgün cavab