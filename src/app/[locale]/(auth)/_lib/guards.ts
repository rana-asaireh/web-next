import {getEmployeeDefaultRoute} from '@users/_lib/utils/user-permissions';
import {ROUTES} from '@auth/_lib/constants/constants';

import {UserType} from '@users/_lib/models/user.type';
import {IUserLoginData} from '@users/_lib/models/employer-login-data.interface';
import {
	ADMIN_DEFAULT_ROUTE,
	ALLOWED_ROUTES,
	EMPLOYER_DEFAULT_ROUTE,
	EMPLOYER_DYNAMIC_ROUTES,
	JOBSEEKER_DEFAULT_ROUTE,
	PUBLIC_DYNAMIC_ROUTES
} from '@auth/_lib/route-guard-containers';

export const getDefaultRoute = ({
	type,
	permissions
}: {
	type: UserType;
	permissions?: string[];
}): string => {
	const routes: {[key in UserType]?: () => string} = {
		Employer: () => EMPLOYER_DEFAULT_ROUTE,
		Employee: () => getEmployeeDefaultRoute({permissions}),
		Admin: () => ADMIN_DEFAULT_ROUTE,
		Jobseeker: () => JOBSEEKER_DEFAULT_ROUTE
	};

	const route = routes[type];
	if (route) {
		return route();
	}

	return ROUTES.LOGIN;
};

//will return if currentPath match a dynamic route from EMPLOYER_DYNAMIC_ROUTES, ..etc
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
	return EMPLOYER_DYNAMIC_ROUTES.find((route) =>
		findMatchedDynamicRoute({route, path: currentPath})
	);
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
	routeCheck: boolean | ((user: IUserLoginData) => boolean);
}): ((user: IUserLoginData) => boolean) | boolean => {
	const matchedRoute = getMatchedPublicRoutesIndex({
		currentPath: pathname
	});

	if (matchedRoute) {
		routeCheck = ALLOWED_ROUTES[matchedRoute];
	}

	return routeCheck;
};
