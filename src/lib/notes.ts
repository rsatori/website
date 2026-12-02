import { getCollection, type CollectionEntry } from "astro:content";
import { notesCategories, type NotesCategory } from "@/config/notes";

export type Entry = CollectionEntry<"notes">;

export const entryHref = (entry: Entry) => `/notes/${entry.id}/`;
export const notesCategoryHref = (category: NotesCategory) => `/notes/category/${category}/`;
export const notesCategoryLabel = (category: NotesCategory) => notesCategories[category].label;

/** Published entries, newest first. Drafts never leave the dev server. */
export async function getNotes() {
  const entries = await getCollection("notes", ({ data }) => import.meta.env.DEV || !data.draft);
  return entries.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** Same category first, then the newest of the rest. */
export const relatedEntries = (entry: Entry, entries: Entry[], count = 3) => {
  const others = entries.filter((other) => other.id !== entry.id);
  const same = others.filter((other) => other.data.category === entry.data.category);
  const rest = others.filter((other) => other.data.category !== entry.data.category);
  return [...same, ...rest].slice(0, count);
};

/** Words per minute, rounded up, never below one. */
export const readingTime = (body = "") =>
  Math.max(1, Math.ceil(body.trim().split(/\s+/).length / 220));
