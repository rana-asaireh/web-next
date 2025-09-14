import {ROUTES} from '@auth/_lib/constants/constants';
import {AppRouterInstance} from 'next/dist/shared/lib/app-router-context.shared-runtime';
import {clearGlobalSwrCache} from '@core-adapter/_lib/utils/swr';
import {locales} from '@/i18n/i18n-config';
import {isValidUserType} from '@users/_lib/utils/user-permissions';
import {DEFAULT_ROUTES} from '@auth/_lib/route-guard-containers';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {
	excludeLocaleFromPath,
	getRouteWithLocale
} from '@core-adapter/_lib/utils/general';
import {fetchServerApi} from '@core-adapter/_lib/utils/fetch';
import {isAuthenticatedUser} from '@core-adapter/_lib/utils/client-storage-management';

/**
 * Utility method to handle redirection based on user type and auth expiry.
 *
 * @param params - Object containing the Next.js router object for navigation.
 */
export const redirectToAuthorizedRoute = async ({
	router,
	accessToken,
	type
	// permissions
}: {
	router: AppRouterInstance;
	accessToken: string;
	type: string;
	completed?: boolean;
	// permissions: {key: string}[];
}): Promise<void> => {
	const isValidUser =
		!accessToken || !(await isAuthenticatedUser(accessToken));

	if (!isValidUser) {
		// If there's no user, no access token, or the token is expired, redirect to the login page
		handleRouting({targetUrl: ROUTES.LOGIN, router});

		return;
	}

	// Redirect based on user type
	switch (type) {
		case USER_TYPE.ADMIN:
			handleRouting({
				targetUrl: DEFAULT_ROUTES?.ADMIN,
				router
			});
			break;
		case USER_TYPE.JOBSEEKER:
			handleRouting({
				// TODO:: will replace it with the default jobseeker page
				targetUrl: DEFAULT_ROUTES?.JOBSEEKER,
				router
			});
			break;
		default:
			// If user type is not recognized, redirect to login page
			handleRouting({targetUrl: ROUTES.LOGIN, router});
			break;
	}
};

const handleRouting = ({
	targetUrl,
	router
}: {
	targetUrl: string;
	router: AppRouterInstance;
}): void => {
	const route = getRouteWithLocale({route: targetUrl});
	router.push(route);
};

const removeUserCookie = async () => {
	await fetchServerApi({
		url: `/next-api/cookie?cookieName=CURRENT_USER`,
		options: {
			method: 'DELETE'
		},
		baseApi: process.env.NEXT_PUBLIC_FRONTEND_ENV
	});
};

export const logout = async (): Promise<void> => {
	await removeUserCookie();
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

export const isValidUser = ({
	type,
	accessToken,
	refreshToken
}: {
	type: string;
	accessToken?: string;
	refreshToken?: string;
}): boolean => {
	const isAuthenticatedUser = !!accessToken && !!refreshToken;

	return isAuthenticatedUser && isValidUserType({type});
};
