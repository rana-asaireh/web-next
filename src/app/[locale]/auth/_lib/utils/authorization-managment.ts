import {ROUTES} from '@auth/_lib/constants/constants';
import {clearGlobalSwrCache} from '@core-adapter/_lib/utils/swr';
import {locales} from '@/i18n/i18n-config';
import {excludeLocaleFromPath} from '@core-adapter/_lib/utils/general';
import {fetchServerApi} from '@core-adapter/_lib/utils/fetch';
import {CURRENT_USER_APIS} from '@users/_lib/constants/apis';
import {removeUserDataFromStorage} from './user-storage';

const removeUserCookie = async () => {
	await fetchServerApi({
		url: CURRENT_USER_APIS.CURRENT_USER_COOKIE_DATA,
		options: {
			method: 'DELETE'
		},
		baseApi: process.env.NEXT_PUBLIC_FRONTEND_ENV
	});
};

const logoutFromApi = async ({
	userId,
	refreshToken,
	accessToken
}: {
	userId: string;
	refreshToken: string;
	accessToken: string;
}) => {
	await fetchServerApi({
		url: CURRENT_USER_APIS.LOGOUT_USER_SESSION.replace('${userId}', userId),
		options: {
			method: 'PUT',
			body: JSON.stringify({refresh_token: refreshToken}),
			headers: {
				Authorization: `Bearer ${accessToken}`
			}
		}
	});
};

export const logout = async ({
	userId,
	refreshToken,
	accessToken
}: {
	userId: string;
	refreshToken: string;
	accessToken: string;
}): Promise<void> => {
	await logoutFromApi({userId, refreshToken, accessToken});
	await removeUserCookie();
	removeUserDataFromStorage();
	const pathnameWithoutLocale = excludeLocaleFromPath({
		locales,
		pathname: window?.location?.pathname
	});
	window.location.href =
		pathnameWithoutLocale == '/' || pathnameWithoutLocale == ''
			? '/'
			: ROUTES.LOGIN;

	window.addEventListener('unload', () => {
		clearGlobalSwrCache();
	});
};

export const isAuthenticatedUser = ({
	accessToken,
	refreshToken
}: {
	accessToken?: string;
	refreshToken?: string;
}): boolean => {
	return !!accessToken && !!refreshToken;
};
