import {ROUTES} from '@auth/_lib/constants/constants';
import {clearGlobalSwrCache} from '@core-adapter/_lib/utils/swr';
import {fetchServerApi} from '@core-adapter/_lib/utils/fetch';
import {CURRENT_USER_APIS} from '@users/_lib/constants/apis';
import {removeUserDataFromStorage} from '@core-adapter/_lib/utils/client-storage-managment';
import {handleRouting} from './routes-management';
import {AppRouterInstance} from 'next/dist/shared/lib/app-router-context.shared-runtime';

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
		url: CURRENT_USER_APIS.LOGOUT_USER_SESSION({userId}),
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
	accessToken,
	router
}: {
	userId: string;
	refreshToken: string;
	accessToken: string;
	router: AppRouterInstance;
}): Promise<void> => {
	await logoutFromApi({userId, refreshToken, accessToken});
	await removeUserCookie();
	removeUserDataFromStorage();
	handleRouting({targetUrl: ROUTES.LOGIN, router});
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
