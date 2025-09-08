import {ROUTES} from '@auth/_lib/constants/constants';
import {UserType} from '@users/_lib/models/user.type';
import {IUserLightDataWithPermissions} from '@users/_lib/models/user-data.interface';
import {
	ALLOWED_ROUTES,
	DEFAULT_ROUTES,
	JOBS_DYNAMIC_ROUTES,
	PUBLIC_DYNAMIC_ROUTES,
	SETTINGS_DYNAMIC_ROUTES,
	USERS_DYNAMIC_ROUTES
} from '@auth/_lib/route-guard-containers';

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

// Find the first route pattern that matches the current path
export const getMatchedPublicRoutesIndex = ({
	currentPath
}: {
	currentPath: string;
}): string | undefined => {
	return PUBLIC_DYNAMIC_ROUTES.find((route) =>
		findMatchedDynamicRoute({route, path: currentPath})
	);
};

// Check if Public Page is Dynamic or not
export const isDynamicPublicPage = ({
	pathname,
	routeCheck
}: {
	pathname: string;
	routeCheck: boolean | ((user: IUserLightDataWithPermissions) => boolean);
}): ((user: IUserLightDataWithPermissions) => boolean) | boolean => {
	const matchedRoute = getMatchedPublicRoutesIndex({
		currentPath: pathname
	});

	if (matchedRoute) {
		routeCheck = ALLOWED_ROUTES[matchedRoute];
	}

	return routeCheck;
};
