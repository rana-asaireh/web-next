import {ANGULAR_ROUTES} from '@core-adapter/_lib/constant/angular-routes';
import {clearGlobalSwrCache} from '@core-adapter/_lib/utils/swr';
import {fetchServerApi} from '@core-adapter/_lib/utils/fetch';
import {CURRENT_USER_APIS} from '@users/_lib/constants/apis';
import {removeUserDataFromStorage} from '@core-adapter/_lib/utils/client-storage-managment';
import {AppRouterInstance} from 'next/dist/shared/lib/app-router-context.shared-runtime';
import {kbFetch} from '@bloovo/web-core/utils';
import {getCurrentUser} from '@users/_lib/utils/users-management';
import {IUserLightData} from '@users/_lib/models/user-data.interface';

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
	refreshToken
}: {
	userId: string;
	refreshToken: string;
}) => {
	await kbFetch(CURRENT_USER_APIS.LOGOUT_USER_SESSION({userId}), {
		method: 'PUT',
		payload: {refresh_token: refreshToken}
	});
};

export const logout = async ({
	router,
	clearUserData
}: {
	router: AppRouterInstance;
	clearUserData?: () => void;
}): Promise<void> => {
	const {refreshToken, _id: userId} =
		(await getCurrentUser()) as IUserLightData;
	await logoutFromApi({userId, refreshToken});
	await removeUserCookie();
	removeUserDataFromStorage();
	clearUserData?.();
	router.push(ANGULAR_ROUTES.AUTH);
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
