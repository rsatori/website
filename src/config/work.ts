/** The disciplines a project can be tagged with. They drive the filters on the work index. */
export const disciplines = {
  bots: { label: "Боты" },
  backend: { label: "Бэкенд" },
  ai: { label: "ИИ" },
  web: { label: "Веб" },
  devops: { label: "DevOps" },
} as const;

export type Discipline = keyof typeof disciplines;
export const disciplineKeys = Object.keys(disciplines) as [Discipline, ...Discipline[]];
