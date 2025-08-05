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
import {IUserLoginData} from '@users/_lib/models/employer-login-data.interface';
import {clearGlobalSwrCache} from '@core-adapter/_lib/utils/swr';
import {locales} from '@/i18n/i18n-config';
import {isValidUserType} from '@users/_lib/utils/user-permissions';
import {
	ALLOWED_ROUTES,
	EMPLOYER_DEFAULT_ROUTE
} from '@auth/_lib/route-guard-containers';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {
	excludeLocaleFromPath,
	redirectToPage
} from '@core-adapter/_lib/utils/general';
import {fetchServerApi} from '@core-adapter/_lib/utils/fetch';
import {isAuthenticatedUser} from '@core-adapter/_lib/utils/client-storage-managment';
import {SETTINGS_ROUTES} from '@settings/_lib/constants/constants';

/**
 * Utility method to handle redirection based on user type and auth expiry.
 *
 * @param params - Object containing the Next.js router object for navigation.
 */
export const redirectToAuthorizedRoute = async ({
	router,
	accessToken,
	type,
	completed,
	locale
	// permissions
}: {
	router: AppRouterInstance;
	accessToken: string;
	type: string;
	completed: boolean;
	locale: string;
	// permissions: {key: string}[];
}): Promise<void> => {
	const isValidUser =
		!accessToken || !(await isAuthenticatedUser(accessToken));

	if (!isValidUser) {
		// If there's no user, no access token, or the token is expired, redirect to the login page
		handleRouting({targetUrl: ROUTES.LOGIN, router, locale});

		return;
	}

	// Redirect based on user type
	switch (type) {
		case USER_TYPE.EMPLOYER:
			handleRouting({
				targetUrl: completed
					? EMPLOYER_DEFAULT_ROUTE
					: ROUTES.EMPLOYER_COMPLETE_REGISTRATION,
				router,
				locale
			});
			break;
		case USER_TYPE.EMPLOYEE:
			// handleRouting({
			// 	targetUrl: getEmployeeDefaultRoute({
			// 		permissions: extractUserPermissionsKeys({
			// 			permissions
			// 		})
			// 	}),
			// 	router,locale
			// });
			break;
		case USER_TYPE.JOBSEEKER:
			handleRouting({
				targetUrl: SETTINGS_ROUTES?.SECURITY,
				router,
				locale
			});
			break;
		default:
			// If user type is not recognized, redirect to login page
			handleRouting({targetUrl: ROUTES.LOGIN, router, locale});
			break;
	}
};

const handleRouting = ({
	targetUrl,
	router,
	locale
}: {
	targetUrl: string;
	router: AppRouterInstance;
	locale: string;
}): void => {
	router.push(`/${locale}/${targetUrl}`);
};

const removeUserCookie = async () => {
	await fetchServerApi({
		url: `/next-api/cookie?cookieName=CURRENT_USER`,
		options: {
			method: 'DELETE'
		},
		baseApi: process.env.NEXT_PUBLIC_FRONTEND_NEXT_API_ENV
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

/**
 * Determines if the current route is allowed for the user.
 * @param {string} pathname - The current pathname without locale.
 * @param {IUserLoginData | null} user - The current user object.
 * @returns {boolean} - Returns true if the route is allowed.
 */
export const isAllowedRoute = ({
	pathname,
	user
}: {
	pathname: string;
	user: IUserLoginData | null;
}): boolean => {
	// Check for static routes
	let routeCheck = ALLOWED_ROUTES[pathname];
	const userType = user?.type;
	const isThisValidUserType = isValidUserType({type: userType as string});
	// Check dynamic routes if no static match is found
	if (routeCheck === undefined && isThisValidUserType) {
		const matchedRoute = getMatchedDynamicRoutesIndex({
			currentPath: pathname
		});

		if (matchedRoute) {
			routeCheck = ALLOWED_ROUTES[matchedRoute];
		}
	}
	if (routeCheck === undefined) {
		routeCheck = isDynamicPublicPage({pathname, routeCheck});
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
	pathname
}: {
	url: URL;
	user: IUserLoginData;
	locale: string;
	isOuterPage: boolean;
	pathname: string;
}): Response | undefined => {
	const {type, completed} = user;
	const isRegistrationPage =
		`${ROUTES.EMPLOYER_COMPLETE_REGISTRATION}`.includes(pathname);
	const isRegistrationPageCompleteCheckPoint =
		`${ROUTES.EMPLOYER_COMPLETE_REGISTRATION_CHECKPOINT}`.includes(
			pathname
		);
	// const extractedPermissionsKeys = extractUserPermissionsKeys({permissions});
	const isThisUserTypeHasCompleteRegistration = [
		USER_TYPE.EMPLOYEE,
		USER_TYPE.ADMIN
	].includes(type as USER_TYPE);

	// handle user redirection based on completed status
	if (!completed && !isThisUserTypeHasCompleteRegistration) {
		//  If the user is authenticated and didn't complete registration form
		//  keep redirecting him to the registration form.
		if (!isRegistrationPage && !isRegistrationPageCompleteCheckPoint) {
			return redirectToPage({
				url,
				locale,
				target: 'employer-registration'
			});
		}
	} else if (isRegistrationPage || isRegistrationPageCompleteCheckPoint) {
		//  If the user is authenticated and completed the registration form
		// this user shouldn't access registration form again and should be directed to his default page
		return redirectToPage({
			url,
			locale,
			target: getDefaultRoute({
				type
				// permissions: extractedPermissionsKeys
			})
		});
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
	// Check if the authenticated user is allowed to access the route
	if (!isAllowedRoute({pathname, user})) {
		return redirectToPage({url, locale, target: '404'});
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
