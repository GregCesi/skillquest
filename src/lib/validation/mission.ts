// src/lib/validation/mission.ts
import { Category, Difficulty, Recurrence } from "../types/mission";

export const TITLE_MIN = 3;
export const TITLE_MAX = 80;
export const DESC_MIN = 10;
export const DESC_MAX = 500;

export function validateTitle(raw: string): string | null {
  const value = raw.trim();
  if (!value) return "Le titre est obligatoire.";
  if (value.length < TITLE_MIN) return `Le titre doit faire au moins ${TITLE_MIN} caractères.`;
  if (value.length > TITLE_MAX) return `Le titre est trop long (max ${TITLE_MAX}).`;
  return null;
}

export function validateDescription(raw: string): string | null {
  const value = raw.trim();
  if (!value) return "La description est obligatoire.";
  if (value.length < DESC_MIN) return `La description doit faire au moins ${DESC_MIN} caractères.`;
  if (value.length > DESC_MAX) return `La description est trop longue (max ${DESC_MAX}).`;
  return null;
}

export function validateCategory(v: string): string | null {
  return Object.values(Category).includes(v as Category)
    ? null
    : "Choisis une catégorie valide.";
}
export function validateDifficulty(v: string): string | null {
  return Object.values(Difficulty).includes(v as Difficulty)
    ? null
    : "Choisis une difficulté valide.";
}
export function validateRecurrence(v: string): string | null {
  return Object.values(Recurrence).includes(v as Recurrence)
    ? null
    : "Choisis une récurrence valide.";
}

// Types d'E/S
type Input = {
  title: string;
  description: string;
  category: string;
  difficulty: string;
  recurrence: string;
  active?: boolean; // optionnel -> true par défaut
};

type Errors = Partial<
  Record<"title" | "description" | "category" | "difficulty" | "recurrence", string>
>;

export function validateMissionCreate(
  raw: Input
):
  | {
      ok: true;
      data: {
        title: string;
        description: string;
        category: Category;
        difficulty: Difficulty;
        recurrence: Recurrence;
        active: boolean;
      };
    }
  | { ok: false; errors: Errors } {
  // 1) Normaliser
  const title = (raw.title ?? "").trim();
  const description = (raw.description ?? "").trim();
  const category = raw.category as Category;
  const difficulty = raw.difficulty as Difficulty;
  const recurrence = raw.recurrence as Recurrence;
  const active = typeof raw.active === "boolean" ? raw.active : true;

  // 2) Valider avec tes fonctions
  const errors: Errors = {};
  const eTitle = validateTitle(title);
  if (eTitle) errors.title = eTitle;

  const eDesc = validateDescription(description);
  if (eDesc) errors.description = eDesc;

  const eCat = validateCategory(category);
  if (eCat) errors.category = eCat;

  const eDiff = validateDifficulty(difficulty);
  if (eDiff) errors.difficulty = eDiff;

  const eRec = validateRecurrence(recurrence);
  if (eRec) errors.recurrence = eRec;

  // 3) Décision
  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  // 4) OK : renvoyer les données normalisées et typées
  return {
    ok: true,
    data: { title, description, category, difficulty, recurrence, active },
  };
}