import {ANGULAR_ROUTES} from '@core-adapter/_lib/constant/angular-routes';
import {clearGlobalSwrCache} from '@core-adapter/_lib/utils/swr';
import {fetchServerApi} from '@core-adapter/_lib/utils/fetch';
import {CURRENT_USER_APIS} from '@users/_lib/constants/apis';
import {removeSsoDataFromStorage, removeUserDataFromStorage} from '@core-adapter/_lib/utils/client-storage-managment';
import {kbFetch} from '@bloovo/web-core/utils';
import {getCurrentUser} from '@users/_lib/utils/users-management';
import {IUserLightData} from '@users/_lib/models/user-data.interface';
import {broadcast} from '@core-adapter/_lib/utils/broadcast';
import {ROUTES} from '../constants/routes.constants';
import {LOGIN_SOURCE} from '../constants/constants';
import {IServiceProvider} from '@settings/_lib/models/website-settings.interface';

export const removeUserCookie = async (): Promise<void> => {
	await fetchServerApi({
		url: CURRENT_USER_APIS.CURRENT_USER_COOKIE_DATA,
		options: {
			method: 'DELETE'
		},
		baseApi: process.env.NEXT_PUBLIC_FRONTEND_ENV
	});
};

const logoutFromApi = async ({refreshToken}: {refreshToken: string}) => {
	await kbFetch(CURRENT_USER_APIS.LOGOUT_USER_SESSION, {
		method: 'PUT',
		payload: {refresh_token: refreshToken}
	});
};

export const logout = async ({ssoProvider}: {ssoProvider?: IServiceProvider} = {}): Promise<void> => {
	const {refreshToken, login_source} = (await getCurrentUser()) as IUserLightData;
	await logoutFromApi({refreshToken});
	await clearLoggedInUserData();
	broadcast('auth-change', {redirectTo: ROUTES.LOGIN});
	if (ssoProvider?.required_fields?.logout_from_sso && login_source === LOGIN_SOURCE.SSO) {
		ssoLogout({ssoProvider});
	} else {
		location.href = ANGULAR_ROUTES.AUTH;
	}
};

export const ssoLogout = ({ssoProvider}: {ssoProvider: IServiceProvider}): void => {
	const {logout_url, post_logout_redirect_url} = ssoProvider.required_fields;
	removeSsoDataFromStorage();
	location.href = `${logout_url}?post_logout_redirect_uri=${post_logout_redirect_url || location.origin + '/auth/sso'}`;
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
