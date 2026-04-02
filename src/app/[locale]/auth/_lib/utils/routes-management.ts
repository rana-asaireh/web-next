import {
	DEFAULT_ROUTES,
	PROTECTED_ROUTES,
	PUBLIC_RESTRICTED_MODULE_ROUTES,
	ROUTES
} from '@auth/_lib/constants/routes.constants';
import {UserType} from '@users/_lib/models/user.type';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {excludeLocaleFromPath, getRouteWithLocale, isClient} from '@core-adapter/_lib/utils/general';
import {AppRouterInstance} from 'next/dist/shared/lib/app-router-context.shared-runtime';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {ANGULAR_ROUTES} from '@core-adapter/_lib/constant/angular-routes';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {SETTINGS_DYNAMIC_ROUTES} from '@settings/_lib/constants/routes.constants';
import {JOBS_DYNAMIC_ROUTES} from '@jobs/_lib/constants/routes.constants';
import {USERS_DYNAMIC_ROUTES} from '@users/_lib/constants/routes.constants';
import {ReadonlyURLSearchParams} from 'next/navigation';
import {IGuards} from '@auth/_lib/models/guard.interface';
import {AGENCY_DYNAMIC_ROUTES} from '@agency/_lib/constants/routes.constants';

export const getDefaultRoute = ({
	type,
	permissions: _permissions
}: {
	type: UserType;
	permissions?: string[];
}): string => {
	switch (type) {
		case USER_TYPE.ADMIN:
			return DEFAULT_ROUTES.ADMIN;
		case USER_TYPE.JOBSEEKER:
			return DEFAULT_ROUTES.JOBSEEKER;
		case USER_TYPE.COMPANY:
			return DEFAULT_ROUTES.COMPANY;
		default:
			return ANGULAR_ROUTES.AUTH;
	}
};

//will return if currentPath match a dynamic route from SETTINGS_DYNAMIC_ROUTES,USERS_DYNAMIC_ROUTES,JOBS_DYNAMIC_ROUTES, ..etc
export const findMatchedDynamicRoute = ({route, path}: {route: string; path: string}): boolean => {
	// Create a regular expression from the pattern
	const regex = new RegExp(`^${route.replace(/\[.*?\]/g, '[^/]+')}$`);

	// Test if the path matches the pattern
	return regex.test(path);
};

// Find the first route pattern that matches the current path
export const getMatchedDynamicRoutesIndex = ({currentPath}: {currentPath: string}): string | undefined => {
	return [...SETTINGS_DYNAMIC_ROUTES, ...USERS_DYNAMIC_ROUTES, ...JOBS_DYNAMIC_ROUTES, ...AGENCY_DYNAMIC_ROUTES].find(
		(route) => findMatchedDynamicRoute({route, path: currentPath})
	);
};

/**
 * Determines if the current route is allowed for the user.
 * @param {string} pathname - The current pathname.
 * @param {IUserFullData} user - The current user object.
 * @returns {boolean} - Returns true if the route is allowed.
 */
export const isAllowedToAccessProtectedRoute = ({
	user,
	pathName,
	websiteSettings,
	searchParams,
	routes = PROTECTED_ROUTES
}: {
	user: IUserFullData;
	pathName: string;
	websiteSettings?: IWebsiteSettings;
	searchParams?: ReadonlyURLSearchParams;
	routes?: IGuards;
}): boolean => {
	const pathnameWithoutLocale = excludeLocaleFromPath({
		pathname: pathName
	});
	let protectedRoute = routes[pathnameWithoutLocale];

	// Check dynamic routes if no static match is found
	if (protectedRoute === undefined) {
		const matchedRouteIndex = getMatchedDynamicRoutesIndex({
			currentPath: pathnameWithoutLocale
		});
		if (matchedRouteIndex) {
			protectedRoute = routes[matchedRouteIndex];
		}
	}

	// If protectedRoute  is a function, execute it with the user data
	if (typeof protectedRoute === 'function') {
		return protectedRoute(user!, websiteSettings, searchParams);
	}

	// Return true for open pages, false otherwise
	return !!protectedRoute;
};

/**
 * Utility method to handle redirection based on user type and auth expiry.
 *
 * @param params - Object containing the Next.js router object for navigation.
 */
export const redirectToAuthorizedRoute = async ({
	router,
	accessToken,
	type
}: {
	router: AppRouterInstance;
	accessToken: string;
	type: string;
	completed?: boolean;
}): Promise<void> => {
	if (!accessToken) {
		//TODO:: will replace it with the refactored login page when done
		// If there's no user, no access token, or the token is expired, redirect to the login page
		handleRouting({
			targetUrl: ANGULAR_ROUTES.AUTH,
			router,
			withLocale: false
		});

		return;
	}

	const urlParams = isClient ? new URLSearchParams(window.location.search) : null;
	const urlRouteToRedirect = urlParams?.get('routeToRedirect');
	const sessionStorageRouteToRedirect = isClient ? window.sessionStorage.getItem('routeToRedirect') : null;
	const routeToRedirect = sessionStorageRouteToRedirect || urlRouteToRedirect;
	if (routeToRedirect) {
		if (isClient && sessionStorageRouteToRedirect) {
			window.sessionStorage.removeItem('routeToRedirect');
		}
		handleRouting({
			targetUrl: routeToRedirect,
			router,
			withLocale: routeToRedirect.startsWith('/en/') || routeToRedirect.startsWith('/ar/')
		});

		return;
	}

	// Redirect based on user type
	switch (type) {
		case USER_TYPE.ADMIN:
			handleRouting({
				targetUrl: DEFAULT_ROUTES?.ADMIN,
				router,
				withLocale: false
			});
			break;
		case USER_TYPE.JOBSEEKER:
			handleRouting({
				// TODO:: will replace it with the default jobseeker page
				targetUrl: DEFAULT_ROUTES?.JOBSEEKER,
				router,
				withLocale: false
			});
			break;
		case USER_TYPE.COMPANY:
			handleRouting({
				targetUrl: DEFAULT_ROUTES.COMPANY,
				router
			});
			break;
		default:
			//TODO:: will replace it with the refactored login page when done
			// If user type is not recognized, redirect to login page
			handleRouting({targetUrl: ROUTES.LOGIN, router, withLocale: false});
			break;
	}
};

// TODO: withLocale will be removed when refactor is done
export const handleRouting = ({
	targetUrl,
	router,
	withLocale = true
}: {
	targetUrl: string;
	router: AppRouterInstance;
	withLocale?: boolean;
}): void => {
	// For Angular routes, we need to use window.location.href to ensure a full page reload
	if (isClient && !withLocale) {
		window.location.href = targetUrl;

		return;
	}
	const route = getRouteWithLocale({route: targetUrl});
	router.push(route);
};

/**
 * Redirects user to their default page based on user type.
 * This utility function determines the appropriate landing page for different user types
 * and handles the navigation accordingly, using Angular routing for Angular pages.
 *
 * @param params.userType - The type of user (admin, jobseeker, etc.)
 * @param params.router - Next.js router instance
 * @param params.withLocale - Whether to add locale prefix to the route (defaults to true)
 * TODO: withLocale will be removed when refactor is done
 */
export const redirectToDefaultPage = ({
	userType,
	router,
	withLocale = true
}: {
	userType: UserType;
	router: AppRouterInstance;
	withLocale?: boolean;
}): void => {
	const defaultRoute = getDefaultRoute({type: userType});

	handleRouting({
		targetUrl: defaultRoute,
		router,
		withLocale
	});
};

/**
 * Determines if a given pathname corresponds to a public route that doesn't require authentication.
 *
 * @param params.pathname - The pathname to evaluate for public access.
 * @returns Returns true if the route is public and accessible without authentication, false otherwise.
 */
export const isPublicRoute = ({pathname}: {pathname: string}): boolean => {
	return pathname === ROUTES.NOT_FOUND || pathname.startsWith('/public') || pathname === '/';
};

/**
 * Determines if a given pathname corresponds to a public route that is restricted with certain conditions.
 * @param params.pathname - The pathname to evaluate for public restricted access.
 * @returns Returns true if the route is a public restricted route, false otherwise.
 */
export const isPublicRestrictedRoute = ({pathname}: {pathname: string}): boolean => {
	return PUBLIC_RESTRICTED_MODULE_ROUTES.some((route) => pathname.startsWith(route));
};
