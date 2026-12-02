/// <reference types="astro/client" />

interface ImportMetaEnv {
  /** Yandex Webmaster verification token. Set locally in .env, never in git. */
  readonly YANDEX_VERIFICATION?: string;
}
