/**
 * About page copy. Only real facts: education, projects and the current focus.
 */
export const about = {
  title: "Мне интересно, как система работает целиком",
  lead: "Меня зовут Руслан, мне 25. Живу в Актобе. Год работаю с ИИ-агентами: пишу бэкенд на Go, изучаю харнесы, скиллы и MCP.",
  photos: {
    main: {
      alt: "Портрет Руслана",
    },
  },
  story: [
    "Учился в Актюбинском региональном университете имени К. Жубанова по специальности «Вычислительная техника и программное обеспечение». Писал на Python, изучал базы данных и машинное обучение. Диплом в 2023.",
    "Тогда же собрал amster: телеграм-бота для заведения. Мой первый проект.",
    "В ноябре 2025 вышел Antigravity, и я начал работать с ИИ-агентами. Дальше были qwen code, opencode и Antigravity CLI.",
    "За этот год сделал бота для трейдинга, скрапер PDF-меню, смену голоса в реальном времени и пульт для Linux с телефона.",
  ],
  figures: [
    { value: 7, suffix: "", label: "Лет практики" },
    { value: 4, suffix: "", label: "Проекта" },
  ],
  path: [
    {
      role: "Университет",
      text: "Вычислительная техника и программное обеспечение, очная форма, бакалавр.",
      place: "АРУ им. К. Жубанова, Актобе",
      period: "2019 - 2023",
    },
    {
      role: "amster",
      text: "Бот для заведения: первый проект от идеи до запуска.",
      place: "Телеграм",
      period: "2023",
    },
    {
      role: "Год с ИИ-агентами",
      text: "Бот для трейдинга, скрапер PDF-меню, смена голоса в реальном времени, пульт для Linux.",
      place: "Свои проекты",
      period: "2025 - 2026",
    },
    {
      role: "Watson",
      text: "Бэкенд на Go, SQLite, OpenAPI, CI/CD, деплой.",
      place: "Сейчас",
      period: "2026",
    },
  ],
  skills: [
    {
      label: "Языки",
      items: [
        { name: "Go", icon: "tech-go", iconClass: "h-5 w-14" },
        { name: "Python", icon: "tech-python" },
        { name: "TypeScript", icon: "tech-typescript" },
      ],
    },
    {
      label: "Бэкенд",
      items: [
        { name: "SQLite", icon: "tech-sqlite" },
        { name: "CUDA", icon: "tech-nvidia" },
        { name: "Harness", icon: "tech-claude" },
      ],
    },
    {
      label: "Фронтенд",
      items: [
        { name: "SvelteKit", icon: "tech-svelte" },
        { name: "Docker", icon: "tech-docker" },
        { name: "CI/CD", icon: "tech-githubactions" },
      ],
    },
    {
      label: "Инфраструктура",
      items: [
        { name: "Linux", icon: "tech-linux" },
        { name: "Cloudflare", icon: "tech-cloudflare" },
        { name: "git", icon: "tech-git" },
      ],
    },
  ],
  watson: {
    title: "Watson",
    text: "ИИ-менеджер и CRM для WhatsApp: ведёт диалог, собирает заказы и брони, помнит клиентов. Бэкенд на Go, SvelteKit, SQLite, деплой и CI/CD.",
    href: "https://watson.rsatori.com",
    label: "watson.rsatori.com",
  },
};
