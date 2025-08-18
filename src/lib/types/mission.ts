export enum Category {
  Coding = "coding",
  Gaming = "gaming",
  Reading = "reading",
  Writing = "writing",
}

export enum Difficulty {
  Easy = "easy",
  Medium = "medium",
  Hard = "hard",
}

export enum Recurrence {
  Once = "once",
  Daily = "daily",
  Weekly = "weekly",
  Monthly = "monthly",
}

export type Mission = {
    id: string;
    title: string;
    description: string;
    category: Category;
    difficulty: Difficulty;
    recurrence: Recurrence;
    active: boolean;
};
    