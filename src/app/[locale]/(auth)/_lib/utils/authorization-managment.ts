import {ROUTES} from '@auth/_lib/constants/constants';
import {
	getCurrentUser,
	isAuthenticatedUser
} from '@users/_lib/utils/users-management';
import {AppRouterInstance} from 'next/dist/shared/lib/app-router-context.shared-runtime';
import {excludeLocaleFromPath, redirectToPage} from '@core/utils/general';
import {
	getDefaultRoute,
	getMatchedDynamicRoutesIndex,
	isDynamicPublicPage
} from '@core/utils/guards';
import {IUserLoginData} from '@users/_lib/models/employer-login-data.interface';
import {
	ALLOWED_ROUTES,
	EMPLOYER_DEFAULT_ROUTE
} from '@core/constants/guard-routes';
import {clearGlobalSwrCache} from '@core/utils/swr';
import {locales} from '@/i18n/i18n-config';
import {ERROR_EXCEPTION_API_PATHS} from '@core/constants/api.constant';
import {jbFetch} from '@core/utils/http/jb-fetch';
import {
	extractUserPermissionsKeys,
	getEmployeeDefaultRoute,
	isValidUserType
} from '@users/_lib/utils/user-permissions';
import {USER_TYPE} from '@/core/constants/general';

/**
 * Utility method to handle redirection based on user type and auth expiry.
 *
 * @param params - Object containing the Next.js router object for navigation.
 */
export const redirectToAuthorizedRoute = async ({
	router
}: {
	router: AppRouterInstance;
}): Promise<void> => {
	const currentUser = await getCurrentUser();
	const isValidUser =
		!currentUser ||
		!currentUser.accessToken ||
		!(await isAuthenticatedUser(currentUser.accessToken));

	if (!isValidUser) {
		// If there's no user, no access token, or the token is expired, redirect to the login page
		handleRouting({targetUrl: ROUTES.LOGIN, router});

		return;
	}

	// Redirect based on user type
	switch (currentUser?.type) {
		case USER_TYPE.EMPLOYER:
			handleRouting({
				targetUrl: currentUser?.completed
					? EMPLOYER_DEFAULT_ROUTE
					: ROUTES.EMPLOYER_COMPLETE_REGISTRATION,
				router
			});
			break;
		case USER_TYPE.EMPLOYEE:
			handleRouting({
				targetUrl: getEmployeeDefaultRoute({
					permissions: extractUserPermissionsKeys({
						permissions: currentUser?.permissions
					})
				}),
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
	router.push(targetUrl);
};

const removeUserCookie = async () => {
	await jbFetch(
		`/next-api/cookie?cookieName=CURRENT_USER`,
		{
			method: 'DELETE'
		},
		process.env.NEXT_PUBLIC_FRONTEND_ENV
	);
};

export const logout = async (): Promise<void> => {
	await removeUserCookie();
	await clearGlobalSwrCache();
	const pathnameWithoutLocale = excludeLocaleFromPath({
		locales,
		pathname: window?.location?.pathname
	});
	window.location.href =
		pathnameWithoutLocale == '/' || pathnameWithoutLocale == ''
			? '/'
			: ROUTES.LOGIN;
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
	const {type, completed, permissions} = user;
	const isRegistrationPage =
		`${ROUTES.EMPLOYER_COMPLETE_REGISTRATION}`.includes(pathname);
	const isRegistrationPageCompleteCheckPoint =
		`${ROUTES.EMPLOYER_COMPLETE_REGISTRATION_CHECKPOINT}`.includes(
			pathname
		);
	const extractedPermissionsKeys = extractUserPermissionsKeys({permissions});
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
				type,
				permissions: extractedPermissionsKeys
			})
		});
	}

	// If the user is authenticated and trying to access an outer page, redirect them to the default route
	if (isOuterPage) {
		return redirectToPage({
			url,
			locale,
			target: getDefaultRoute({
				type,
				permissions: extractedPermissionsKeys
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
