import { services } from "@/config/services";

export const siteConfig = {
  name: "rsatori",
  /** The person's name, used in the footer and the legal line. */
  legalName: "Ruslan Beketov",
  /** The name in the copyright line. */
  copyright: "Ruslan Beketov",
  tagline: "Разработчик из Актобе",
  /** A sentence under the logo in the footer. */
  summary: "Разработчик из Актобе, Казахстан.",
  title: "Руслан, разработчик из Актобе",
  description:
    "Руслан, разработчик из Актобе. Собираю продукты целиком: боты, бэкенд на Go, ИИ, кабинет и деплой. Например, Watson.",
  siteUrl: "https://rsatori.com",
  language: "ru",
  locale: "ru_RU",
  dateLocale: "ru-RU",
  socialImage: "/og-image.png",
  email: "rslsatori@gmail.com",
  /** The call to action in the header, the menu and the footer. */
  action: { label: "Контакты", href: "/contact/" },
  /** The one channel a person actually answers on. */
  whatsapp: { label: "WhatsApp", value: "+7 775 645 16 65", href: "https://wa.me/77756451665" },
  /** The short line beside the status dot in the header and hero. Leave empty to hide both. */
  availability: "",
  socials: [
    { label: "GitHub", href: "https://github.com/rsatori" },
    { label: "Instagram", href: "https://www.instagram.com/ruslansatori/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ruslan-beketov-931255449" },
  ],
};

export interface NavLink {
  label: string;
  href: string;
}

export const navigation: NavLink[] = [
  { label: "Проекты", href: "/work/" },
  { label: "Процесс", href: "/services/" },
  { label: "Обо мне", href: "/about/" },
  { label: "Заметки", href: "/notes/" },
  { label: "Контакты", href: "/contact/" },
];

export interface NavColumn {
  title: string;
  links: NavLink[];
}

export const footerNavigation: NavColumn[] = [
  {
    title: "Разделы",
    links: [
      { label: "Проекты", href: "/work/" },
      { label: "Обо мне", href: "/about/" },
      { label: "Заметки", href: "/notes/" },
      { label: "Контакты", href: "/contact/" },
    ],
  },
  {
    title: "Процесс",
    links: services.map((service) => ({ label: service.title, href: `/services/#${service.key}` })),
  },
];

/** The small links under the footer. */
export const legalNavigation: NavLink[] = [
  { label: "Приватность", href: "/legal/privacy/" },
  { label: "Условия", href: "/legal/terms/" },
];
