import {isClient} from './general';

export const getLocaleFromCookie = (): string => {
	if (isClient) {
		const name = `NEXT_LOCALE=`;
		const cookies = document?.cookie?.split('; ');
		for (const cookie of cookies) {
			if (cookie.startsWith(name)) {
				return decodeURIComponent(cookie.slice(name.length));
			}
		}
	}

	return '';
};
