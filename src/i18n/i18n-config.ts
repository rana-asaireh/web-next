import {LocalePrefix} from 'next-intl/routing';

export type Locale = (typeof locales)[number];

export const defaultLocale = 'en' as const;
export const locales = ['en', 'ar'] as const;

export const localePrefix: LocalePrefix<typeof locales> = 'always';

export const port = process.env.PORT || 3000;
