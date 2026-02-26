import {DEFAULT_ROUTES, PROTECTED_ROUTES, ROUTES} from '@auth/_lib/constants/routes.constants';
import {UserType} from '@users/_lib/models/user.type';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {excludeLocaleFromPath, getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {AppRouterInstance} from 'next/dist/shared/lib/app-router-context.shared-runtime';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {ANGULAR_ROUTES} from '@core-adapter/_lib/constant/angular-routes';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {SETTINGS_DYNAMIC_ROUTES} from '@settings/_lib/constants/routes.constants';
import {JOBS_DYNAMIC_ROUTES} from '@jobs/_lib/constants/routes.constants';
import {USERS_DYNAMIC_ROUTES} from '@users/_lib/constants/routes.constants';
import {GuardFn} from '../models/guard.type';
import {IGuards} from '../models/guard.interface';
import {isScreenVisible} from '@system-admin/_lib/utils/screen-visibility';

export const getDefaultRoute = ({
	type,
	permissions: _permissions
}: {
	type: UserType;
	permissions?: string[];
}): string => {
	//TODO: edit routes when refactor is done
	const routes: {[key in UserType]?: () => string} = {
		Admin: () => ANGULAR_ROUTES.ADMIN_DASHBOARD,
		Jobseeker: () => ANGULAR_ROUTES.JOB_SEEKER_PROFILE
	};

	const route = routes[type];
	if (route) {
		return route();
	}

	return ANGULAR_ROUTES.AUTH;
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
	return [...SETTINGS_DYNAMIC_ROUTES, ...USERS_DYNAMIC_ROUTES, ...JOBS_DYNAMIC_ROUTES].find((route) =>
		findMatchedDynamicRoute({route, path: currentPath})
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
	websiteSettings
}: {
	user: IUserFullData;
	pathName: string;
	websiteSettings?: IWebsiteSettings;
}): boolean => {
	const pathnameWithoutLocale = excludeLocaleFromPath({
		pathname: pathName
	});
	let protectedRoute = PROTECTED_ROUTES[pathnameWithoutLocale];

	// Check dynamic routes if no static match is found
	if (protectedRoute === undefined) {
		const matchedRouteIndex = getMatchedDynamicRoutesIndex({
			currentPath: pathnameWithoutLocale
		});
		if (matchedRouteIndex) {
			protectedRoute = PROTECTED_ROUTES[matchedRouteIndex];
		}
	}

	// If protectedRoute  is a function, execute it with the user data
	if (typeof protectedRoute === 'function') {
		return protectedRoute(user!, websiteSettings);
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
	const route = withLocale ? getRouteWithLocale({route: targetUrl}) : targetUrl;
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
 * Appends a screen visibility check to each guard in the provided guards map.
 *
 * Returns a new guards map where every guard first checks whether `screenKey`
 * is visible, then executes the original guard only if visible.
 *
 * If the screen is hidden, the appended visibility check short-circuits and returns `false`.
 * This function does not mutate the original `guards` object.
 *
 * @param params - Function parameters.
 * @param params.guards - Map of guards to wrap with the appended screen visibility check.
 * @param params.screenKey - Screen key used to evaluate visibility from `websiteSettings.screen_visibility`.
 *
 * @returns A new guards map with the appended screen visibility check applied to each guard.
 */
export const appendScreenVisibilityCheckToGuards = ({
	guards,
	screenKey
}: {
	guards: Record<string, GuardFn>;
	screenKey: string;
}): IGuards =>
	Object.fromEntries(
		Object.entries(guards).map(([key, guard]): [string, GuardFn] => [
			key,
			(user, websiteSettings) =>
				isScreenVisible({screenVisibility: websiteSettings?.screen_visibility, key: screenKey}) &&
				guard(user, websiteSettings)
		])
	);
