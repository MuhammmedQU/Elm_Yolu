import type { Lesson, Module } from "./types";
import { m1Lessons } from "./lessons/m1";
import { m2Lessons } from "./lessons/m2";
import { m3Lessons } from "./lessons/m3";
import { m4Lessons } from "./lessons/m4";
import { m5Lessons } from "./lessons/m5";

export * from "./types";

export const curriculum: Module[] = [
  {
    id: "m1",
    slug: "aqeedah-tawheed",
    order: 1,
    title: "Əqidə və Tövhid (Təkallahlıq)",
    subtitle: "Biliklərin təməli",
    description:
      "Rəbbini və yaradılış məqsədini tanı, saleh sələflərin əqidəsini öyrən. Bütün digər biliklər bu təməl üzərində qurulur.",
    icon: "foundation",
    lessons: m1Lessons,
  },
  {
    id: "m2",
    slug: "worship-fiqh",
    order: 2,
    title: "Gündəlik ibadət və fiqh",
    subtitle: "Təharət və namaz",
    description: "Dəlillərə əsaslanaraq necə təmizlənməyi və Peyğəmbərin ﷺ qıldığı kimi addım-addım namaz qılmağı öyrən.",
    icon: "worship",
    lessons: m2Lessons,
  },
  {
    id: "m3",
    slug: "salafi-manhaj",
    order: 3,
    title: "Sələf Mənhəci (İlk üç nəslin yolu)",
    subtitle: "Metod və Sünnəyə (Peyğəmbərin ﷺ yoluna) tabe olmaq",
    description:
      "Quranı və Sünnəni (Peyğəmbərin ﷺ yolunu) səhabələrin anladığı kimi anla; bidəti (dində sonradan uydurulan yeniliyi) tanımağı və ondan çəkinməyi öyrən.",
    icon: "manhaj",
    lessons: m3Lessons,
  },
  {
    id: "m4",
    slug: "shield-against-fitan",
    order: 4,
    title: "Müasir fitnələrə (imtahan və azdırıcı təsirlərə) qarşı sipər",
    subtitle: "Şübhələr, rəqəmsal vəsvəsələr və ideologiyalar",
    description:
      "Ekranlar, lentlər və müasir ideologiyalar vasitəsilə yayılan şübhələrə (şübühat) və nəfsin istəklərinə (şəhəvat) qarşı biliklə möhkəmlən.",
    icon: "shield",
    lessons: m4Lessons,
  },
  {
    id: "m5",
    slug: "character-and-youth",
    order: 5,
    title: "Əxlaq, ədəb və gənclik",
    subtitle: "Valideynlər, sosial media və dost seçimi",
    description:
      "Elm insanın əxlaqında görünməlidir: valideynlərə ehtiramda, internetdə dilini qorumaqda və saleh dostlar seçməkdə.",
    icon: "character",
    lessons: m5Lessons,
  },
];

/** Bütün dərslər kiliddən açılma ardıcıllığına uyğun verilir. */
export const allLessons: Lesson[] = curriculum.flatMap((m) => m.lessons);
export const totalLessons = allLessons.length;

export function getLesson(id: string): Lesson | undefined {
  return allLessons.find((l) => l.id === id);
}

export function getModule(id: string): Module | undefined {
  return curriculum.find((m) => m.id === id);
}

export type LessonStatus = "locked" | "unlocked" | "completed";

export function getLessonStatus(lessonId: string, completed: string[]): LessonStatus {
  if (completed.includes(lessonId)) return "completed";
  const idx = allLessons.findIndex((l) => l.id === lessonId);
  if (idx <= 0) return "unlocked";
  return completed.includes(allLessons[idx - 1].id) ? "unlocked" : "locked";
}

export function getNextLesson(lessonId: string): Lesson | undefined {
  const idx = allLessons.findIndex((l) => l.id === lessonId);
  return idx >= 0 ? allLessons[idx + 1] : undefined;
}

export function getPreviousLesson(lessonId: string): Lesson | undefined {
  const idx = allLessons.findIndex((l) => l.id === lessonId);
  return idx > 0 ? allLessons[idx - 1] : undefined;
}

export function getModuleProgress(module: Module, completed: string[]) {
  const done = module.lessons.filter((l) => completed.includes(l.id)).length;
  return { done, total: module.lessons.length, percent: Math.round((done / module.lessons.length) * 100) };
}