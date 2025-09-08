import {
	ERROR_EXCEPTION_API_PATHS,
	ROUTES
} from '@auth/_lib/constants/constants';
import {AppRouterInstance} from 'next/dist/shared/lib/app-router-context.shared-runtime';
import {
	getDefaultRoute,
	getMatchedDynamicRoutesIndex,
	isDynamicPublicPage
} from '@auth/_lib/guards';
import {
	IJobseekerUserData,
	IUserLightDataWithPermissions
} from '@users/_lib/models/user-data.interface';
import {clearGlobalSwrCache} from '@core-adapter/_lib/utils/swr';
import {locales} from '@/i18n/i18n-config';
import {isValidUserType} from '@users/_lib/utils/user-permissions';
import {
	ALLOWED_ROUTES,
	DEFAULT_ROUTES
} from '@auth/_lib/route-guard-containers';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {
	excludeLocaleFromPath,
	getRouteWithLocale,
	redirectToPage
} from '@core-adapter/_lib/utils/general';
import {fetchServerApi} from '@core-adapter/_lib/utils/fetch';
import {isAuthenticatedUser} from '@core-adapter/_lib/utils/client-storage-management';
import {USER_APIS} from '@users/_lib/constants/apis';
import {redirectToAngularPage} from '@users/_lib/utils/user';
import {ANGULAR_ROUTES} from '@core-adapter/_lib/constant/angular-routes';
import {removeUserDetailsFromStorages} from '@users/_lib/utils/user-client-storage-management';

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
		url: USER_APIS.LOGOUT_USER_SESSION.replace('${userId}', userId),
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
	removeUserDetailsFromStorages();
	//TODO: edit route of login when implement its page
	redirectToAngularPage({link: ANGULAR_ROUTES.AUTH});

	window.addEventListener('unload', () => {
		clearGlobalSwrCache();
	});
};

/**
 * Determines if the current route is allowed for the user.
 * @param {string} pathname - The current pathname.
 * @param {IUserLoginData | null} user - The current user object.
 * @returns {boolean} - Returns true if the route is allowed.
 */
export const isAllowedRoute = ({
	pathname,
	user
}: {
	pathname: string;
	user: IUserLightDataWithPermissions | null;
}): boolean => {
	const pathnameWithoutLocale = excludeLocaleFromPath({pathname, locales});
	// Check for static routes
	let routeCheck = ALLOWED_ROUTES[pathnameWithoutLocale];
	const userType = user?.type;
	const isThisValidUserType = isValidUserType({type: userType as string});
	// Check dynamic routes if no static match is found
	if (routeCheck === undefined && isThisValidUserType) {
		const matchedRoute = getMatchedDynamicRoutesIndex({
			currentPath: pathnameWithoutLocale
		});

		if (matchedRoute) {
			routeCheck = ALLOWED_ROUTES[matchedRoute];
		}
	}
	if (routeCheck === undefined) {
		routeCheck = isDynamicPublicPage({
			pathname: pathnameWithoutLocale,
			routeCheck
		});
	}
	// If routeCheck is a function, execute it with the user data
	if (typeof routeCheck === 'function') {
		return routeCheck(user!);
	}

	// Return true for open pages, false otherwise
	return !!routeCheck;
};

/*
 * This function is responsible for specific cases:
 *
 * 1. If the user is authenticated and didn't complete registration form keep redirecting him to the registration form.
 * 2. If the user is authenticated and completed the registration form this user shouldn't access registration form again and should be directed to his default page.
 * 3. If the user is authenticated and trying to access an outer page, redirect them to the default route.
 * 4. Check if the authenticated user is allowed to access the route if not redirect him to 404 page.
 * */
export const handleMiddlewareRouting = ({
	url,
	user,
	locale,
	isOuterPage,
	pathname: _pathname
}: {
	url: URL;
	user: IJobseekerUserData;
	locale: string;
	isOuterPage: boolean;
	pathname: string;
}): Response | undefined => {
	const {type, completed} = user;
	// TODO:: will back after set permissions in the system
	// 	const isRegistrationPage =
	// ${ROUTES.EMPLOYER_COMPLETE_REGISTRATION}.includes(pathname);
	// const isRegistrationPageCompleteCheckPoint =
	// ${ROUTES.EMPLOYER_COMPLETE_REGISTRATION_CHECKPOINT}.includes(
	// pathname
	// );
	// const extractedPermissionsKeys = extractUserPermissionsKeys({permissions});
	const isThisUserTypeHasCompleteRegistration = [
		USER_TYPE.JOBSEEKER
	].includes(type as USER_TYPE);

	// handle user redirection based on completed status
	if (!completed && !isThisUserTypeHasCompleteRegistration) {
		//  If the user is authenticated and didn't complete registration form
		//  keep redirecting him to the registration form.
	}

	// If the user is authenticated and trying to access an outer page, redirect them to the default route
	if (isOuterPage) {
		return redirectToPage({
			url,
			locale,
			target: getDefaultRoute({
				type
				// permissions: extractedPermissionsKeys
			})
		});
	}
};

export const isErrorExceptionApiPath = ({
	pathname
}: {
	pathname: string;
}): boolean =>
	ERROR_EXCEPTION_API_PATHS.some((api) => pathname?.split('?')[0] === api);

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
