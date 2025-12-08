import {ANGULAR_ROUTES} from '@core-adapter/_lib/constant/angular-routes';
import {clearGlobalSwrCache} from '@core-adapter/_lib/utils/swr';
import {fetchServerApi} from '@core-adapter/_lib/utils/fetch';
import {CURRENT_USER_APIS} from '@users/_lib/constants/apis';
import {removeUserDataFromStorage} from '@core-adapter/_lib/utils/client-storage-managment';
import {kbFetch} from '@bloovo/web-core/utils';
import {getCurrentUser} from '@users/_lib/utils/users-management';
import {IUserLightData} from '@users/_lib/models/user-data.interface';
import {broadcast} from '@core-adapter/_lib/utils/broadcast';
import {ROUTES} from '../constants/routes.constants';

export const removeUserCookie = async (): Promise<void> => {
	await fetchServerApi({
		url: CURRENT_USER_APIS.CURRENT_USER_COOKIE_DATA,
		options: {
			method: 'DELETE'
		},
		baseApi: process.env.NEXT_PUBLIC_FRONTEND_ENV
	});
};

const logoutFromApi = async ({userId, refreshToken}: {userId: string; refreshToken: string}) => {
	await kbFetch(CURRENT_USER_APIS.LOGOUT_USER_SESSION({userId}), {
		method: 'PUT',
		payload: {refresh_token: refreshToken}
	});
};

export const logout = async (): Promise<void> => {
	const {refreshToken, _id: userId} = (await getCurrentUser()) as IUserLightData;
	await logoutFromApi({userId, refreshToken});
	await clearLoggedInUserData();
	broadcast('auth-change', {redirectTo: ROUTES.LOGIN});
	location.href = ANGULAR_ROUTES.AUTH;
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

export const clearLoggedInUserData = async (): Promise<void> => {
	await removeUserCookie();
	removeUserDataFromStorage();
	window.addEventListener('unload', () => {
		clearGlobalSwrCache();
	});
};
