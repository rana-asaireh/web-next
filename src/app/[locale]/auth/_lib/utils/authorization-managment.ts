import {ROUTES} from '@auth/_lib/constants/constants';
import {clearGlobalSwrCache} from '@core-adapter/_lib/utils/swr';
import {fetchServerApi} from '@core-adapter/_lib/utils/fetch';
import {CURRENT_USER_APIS} from '@users/_lib/constants/apis';
import {removeUserDataFromStorage} from '@core-adapter/_lib/utils/client-storage-managment';
import {redirectToAngularPage} from './routes-management';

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
	accessToken
}: {
	userId: string;
	refreshToken: string;
	accessToken: string;
}): Promise<void> => {
	await logoutFromApi({userId, refreshToken, accessToken});
	await removeUserCookie();
	removeUserDataFromStorage();
	redirectToAngularPage({link: ROUTES.LOGIN});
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
