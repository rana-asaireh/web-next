import {ROUTES} from '@auth/_lib/constants/constants';
import {UserType} from '@users/_lib/models/user.type';
import {
	DEFAULT_ROUTES,
	JOBS_DYNAMIC_ROUTES,
	PROTECTED_ROUTES,
	SETTINGS_DYNAMIC_ROUTES,
	USERS_DYNAMIC_ROUTES
} from '@auth/_lib/route-guard-containers';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {excludeLocaleFromPath} from '@core-adapter/_lib/utils/general';
import {locales} from '@/i18n/i18n-config';

export const getDefaultRoute = ({
	type,
	permissions: _permissions
}: {
	type: UserType;
	permissions?: string[];
}): string => {
	const routes: {[key in UserType]?: () => string} = {
		Admin: () => DEFAULT_ROUTES.ADMIN,
		Jobseeker: () => DEFAULT_ROUTES.JOBSEEKER
	};

	const route = routes[type];
	if (route) {
		return route();
	}

	return ROUTES.LOGIN;
};

//will return if currentPath match a dynamic route from SETTINGS_DYNAMIC_ROUTES,USERS_DYNAMIC_ROUTES,JOBS_DYNAMIC_ROUTES, ..etc
export const findMatchedDynamicRoute = ({
	route,
	path
}: {
	route: string;
	path: string;
}): boolean => {
	// Create a regular expression from the pattern
	const regex = new RegExp(`^${route.replace(/\[.*?\]/g, '[^/]+')}$`);

	// Test if the path matches the pattern
	return regex.test(path);
};

// Find the first route pattern that matches the current path
export const getMatchedDynamicRoutesIndex = ({
	currentPath
}: {
	currentPath: string;
}): string | undefined => {
	return [
		...SETTINGS_DYNAMIC_ROUTES,
		...USERS_DYNAMIC_ROUTES,
		...JOBS_DYNAMIC_ROUTES
	].find((route) => findMatchedDynamicRoute({route, path: currentPath}));
};

/**
 * Determines if the current route is allowed for the user.
 * @param {string} pathname - The current pathname.
 * @param {IUserFullData} user - The current user object.
 * @returns {boolean} - Returns true if the route is allowed.
 */
export const isAllowedToAccessProtectedRoute = ({
	user,
	pathName
}: {
	user: IUserFullData;
	pathName: string;
}): boolean => {
	const pathnameWithoutLocale = excludeLocaleFromPath({
		locales,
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
		return protectedRoute(user!);
	}

	// Return true for open pages, false otherwise
	return !!protectedRoute;
};
