import {getCookie} from '@core-adapter/_lib/utils/storage-managment';
import {defineRouting} from 'next-intl/routing';

export async function getRouting(): Promise<ReturnType<typeof defineRouting>> {
	const defaultLocale =
		((await getCookie({name: 'NEXT_LOCALE'})) as 'ar' | 'en' | undefined) ||
		'en';

	return defineRouting({
		locales: ['en', 'ar'],
		defaultLocale,
		localePrefix: {
			mode: 'always',
			prefixes: {
				en: '/en',
				ar: '/ar'
			}
		},
		pathnames: {
			'/': '/'
		}
	});
}
