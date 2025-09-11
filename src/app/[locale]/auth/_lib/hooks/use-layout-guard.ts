'use client';

import {useLayoutEffect, useState} from 'react';
import {usePathname, useRouter} from 'next/navigation';
import {PUBLIC_ROUTES} from '@public-module/_lib/constants/constant';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {
	excludeLocaleFromPath,
	getRouteWithLocale,
	isPageInList
} from '@core-adapter/_lib/utils/general';
import {getMatchedDynamicRoutesIndex} from '../guards';
import {locales} from '@/i18n/i18n-config';
import {
	AUTH_RESTRICTED_ROUTES,
	PROTECTED_ROUTES
} from '../route-guard-containers';

/**
 * Custom React hook to guard access to application routes based on the current user's
 * permissions and route authorization rules.
 *
 * @param {Object} params - The parameters object.
 * @param {IUserFullData | undefined} params.userLightData - Basic user information (e.g. id, type, etc.).
 * @param {string[]} params.permissions - List of permissions assigned to the user.
 *
 * @returns {Object} - An object containing:
 * - {boolean} isAllowedToAccessRoute - Indicates whether the current user is authorized
 *   to access the current route.
 *
 * @description
 * This hook determines if the user has access to the current route:
 * 1. Retrieves the current pathname from Next.js navigation.
 * 2. Uses `isAllowedToAccessProtectedRoute` to check if the route is permitted for the user
 *    (based on `userLightData` and `permissions`).
 * 3. Updates internal state to reflect whether the route is allowed.
 * 4. If unauthorized, automatically redirects the user to the public
 *    NOT_FOUND page (localized via `getRouteWithLocale`).
 *
 * @example
 * ```tsx
 * const { isAllowedToAccessRoute } = useLayoutGuard({
 *   userLightData,
 *   permissions
 * });
 *
 * return <UserProvider>{children}</UserProvider>;
 * ```
 */

export const useLayoutGuard = ({
	userFullData
}: {
	userFullData: IUserFullData | undefined;
}): {
	isAllowedToAccessRoute: boolean;
	permissionCheckComplete: boolean;
} => {
	const [isAllowedToAccessRoute, setIsAllowedToAccessRoute] = useState(false);
	// Track when permission evaluation is complete to prevent content flash
	const [permissionCheckComplete, setPermissionCheckComplete] =
		useState(false);
	const pathname = usePathname();
	const router = useRouter();
	const pathnameWithoutLocale = excludeLocaleFromPath({
		pathname,
		locales
	});

	const isPathInPageList = ({pageList}: {pageList: string[]}): boolean => {
		return isPageInList({
			pagesList: pageList,
			pathname: pathnameWithoutLocale
		}) as boolean;
	};

	//TODO: we will move all public routes inside public module later
	// so we dont need to check by isPageInList
	const isPublicRoute =
		isPathInPageList({
			pageList: Object.values(PUBLIC_ROUTES)
		}) || pathnameWithoutLocale.startsWith('/public');

	const isAuthRestrictedPage = isPathInPageList({
		pageList: AUTH_RESTRICTED_ROUTES
	});

	/**
	 * Determines if the current route is allowed for the user.
	 * @param {string} pathname - The current pathname.
	 * @param {IUserFullData} user - The current user object.
	 * @returns {boolean} - Returns true if the route is allowed.
	 */
	const isAllowedToAccessProtectedRoute = ({
		user
	}: {
		user: IUserFullData;
	}): boolean => {
		let routeCheck = PROTECTED_ROUTES[pathnameWithoutLocale];

		// Check dynamic routes if no static match is found
		if (routeCheck === undefined) {
			const matchedRoute = getMatchedDynamicRoutesIndex({
				currentPath: pathnameWithoutLocale
			});
			if (matchedRoute) {
				routeCheck = PROTECTED_ROUTES[matchedRoute];
			}
		}

		// If routeCheck is a function, execute it with the user data
		if (typeof routeCheck === 'function') {
			return routeCheck(user!);
		}

		// Return true for open pages, false otherwise
		return !!routeCheck;
	};

	useLayoutEffect(() => {
		// Public routes are always accessible
		if (isPublicRoute) {
			setIsAllowedToAccessRoute(true);
			setPermissionCheckComplete(true);

			return;
		}

		// Auth-restricted pages (login, signup) are accessible without user data
		if (isAuthRestrictedPage && !userFullData?._id) {
			setIsAllowedToAccessRoute(true);
			setPermissionCheckComplete(true);

			return;
		}

		// For protected routes, wait until we have user data
		if (!userFullData?._id && !isPublicRoute && !isAuthRestrictedPage) {
			setPermissionCheckComplete(false);

			return;
		}

		// Perform actual permission check with user data
		const isAllowed = isAllowedToAccessProtectedRoute({
			user: userFullData as IUserFullData
		});

		setIsAllowedToAccessRoute(isAllowed);
		setPermissionCheckComplete(true);

		// Redirect unauthorized users to 404
		if (!isAllowed) {
			router.replace(
				getRouteWithLocale({route: PUBLIC_ROUTES.NOT_FOUND})
			);
		}
	}, [userFullData, pathname]);

	return {
		isAllowedToAccessRoute,
		permissionCheckComplete
	};
};
