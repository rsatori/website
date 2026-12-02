import { siteConfig } from "@/config/site";
import { entryHref, type Entry } from "@/lib/notes";
import { workHref, type Work } from "@/lib/work";

const absolute = (path: string) => new URL(path, siteConfig.siteUrl).toString();

const socialProfiles = siteConfig.socials
  .filter((social) => social.href.startsWith("http"))
  .map((social) => social.href);

/** The site belongs to one person, so the person is the primary entity. */
const person = {
  "@type": "Person",
  "@id": absolute("/#person"),
  name: siteConfig.legalName,
  jobTitle: "Разработчик",
  description: siteConfig.description,
  url: siteConfig.siteUrl,
  ...(siteConfig.email ? { email: `mailto:${siteConfig.email}` } : {}),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Актобе",
    addressCountry: "KZ",
  },
  sameAs: socialProfiles,
};

const breadcrumbs = (items: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Главная", path: "/" }, ...items].map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: absolute(item.path),
  })),
});

export const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@graph": [
    person,
    {
      "@type": "WebSite",
      "@id": absolute("/#website"),
      name: siteConfig.name,
      url: siteConfig.siteUrl,
      description: siteConfig.description,
      inLanguage: siteConfig.language,
      publisher: { "@id": person["@id"] },
    },
  ],
});

export const workSchema = (work: Work, image: string) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CreativeWork",
      name: `${work.data.title}: ${work.data.headline}`,
      description: work.data.summary,
      image: absolute(image),
      dateCreated: String(work.data.year),
      url: absolute(workHref(work)),
      creator: { "@id": person["@id"] },
      inLanguage: siteConfig.language,
    },
    person,
    breadcrumbs([
      { name: "Проекты", path: "/work/" },
      { name: work.data.title, path: workHref(work) },
    ]),
  ],
});

export const articleSchema = (entry: Entry, image?: string) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: entry.data.title,
      description: entry.data.description,
      image: image ? absolute(image) : undefined,
      datePublished: entry.data.date.toISOString(),
      dateModified: (entry.data.updated ?? entry.data.date).toISOString(),
      author: { "@id": person["@id"] },
      publisher: { "@id": person["@id"] },
      mainEntityOfPage: absolute(entryHref(entry)),
      inLanguage: siteConfig.language,
    },
    person,
    breadcrumbs([
      { name: "Заметки", path: "/notes/" },
      { name: entry.data.title, path: entryHref(entry) },
    ]),
  ],
});
