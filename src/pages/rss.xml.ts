import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { siteConfig } from "@/config/site";
import { entryHref, getNotes, notesCategoryLabel } from "@/lib/notes";

export const GET: APIRoute = async () => {
  const entries = await getNotes();
  return rss({
    title: `${siteConfig.name}: заметки`,
    description: siteConfig.description,
    site: siteConfig.siteUrl,
    items: entries.slice(0, 20).map((entry) => ({
      title: entry.data.title,
      description: entry.data.description,
      pubDate: entry.data.date,
      link: entryHref(entry),
      categories: [notesCategoryLabel(entry.data.category)],
      author: siteConfig.email,
    })),
    customData: `<language>${siteConfig.language}</language>`,
  });
};
