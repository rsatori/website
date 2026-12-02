export const notesCategories = {
  code: {
    label: "Код",
    description: "Заметки о коде, инструментах и том, что действительно работает.",
  },
  thoughts: {
    label: "Мысли",
    description: "Наблюдения об ИИ, технологиях и ясности.",
  },
  process: {
    label: "Процесс",
    description: "Как устроена работа над проектами: от идеи до запуска.",
  },
} as const;

export type NotesCategory = keyof typeof notesCategories;
export const notesCategoryKeys = Object.keys(notesCategories) as [
  NotesCategory,
  ...NotesCategory[],
];

/** Entries per page on the notes archive and its category pages. */
export const notesPageSize = 9;
