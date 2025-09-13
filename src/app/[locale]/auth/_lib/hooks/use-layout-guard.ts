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
 * React hook to guard access to application routes based on user authentication and route protection rules.
 *
 * @param {Object} params - Parameters object.
 * @param {IUserFullData | undefined} params.userFullData - The current user's full data object, or undefined if not authenticated.
 *
 * @returns {{ isAllowedToAccessRoute: boolean; isPermissionCheckComplete: boolean }} - An object containing:
 *   - isAllowedToAccessRoute: Whether the current user is authorized to access the current route.
 *   - isPermissionCheckComplete: Whether the permission check has completed (prevents content flash).
 *
 * @description
 * This hook determines if the user is allowed to access the current route:
 * 1. Retrieves the current pathname from Next.js navigation.
 * 2. Checks if the route is public, auth-restricted, or protected.
 * 3. For protected routes, evaluates user permissions and route rules.
 * 4. Updates state to reflect access and completion status.
 * 5. Redirects unauthorized users to the localized NOT_FOUND page.
 *
 * @example
 * ```tsx
 * const { isAllowedToAccessRoute, isPermissionCheckComplete } = useLayoutGuard({
 *   userFullData
 * });
 *
 * if (!isPermissionCheckComplete) return <LoadingSpinner />;
 * if (!isAllowedToAccessRoute) return null;
 * return <UserProvider>{children}</UserProvider>;
 * ```
 */

export const useLayoutGuard = ({
	userFullData
}: {
	userFullData: IUserFullData | undefined;
}): {
	isAllowedToAccessRoute: boolean;
	isPermissionCheckComplete: boolean;
} => {
	const [isAllowedToAccessRoute, setIsAllowedToAccessRoute] = useState(false);
	// Track when permission evaluation is complete to prevent content flash
	const [isPermissionCheckComplete, setIsPermissionCheckComplete] =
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

	useLayoutEffect(() => {
		// Public routes are always accessible
		// Auth-restricted pages are accessible only if user is not logged in
		if (isPublicRoute || isAuthRestrictedPage) {
			setIsAllowedToAccessRoute(true);
			setIsPermissionCheckComplete(true);

			return;
		}

		// For protected routes, wait until we have user data
		// in middleware we already redirect unauthenticated user to login page
		if (!userFullData?._id) {
			setIsPermissionCheckComplete(false);

			return;
		}

		// Perform actual permission check with user data
		const isAllowed = isAllowedToAccessProtectedRoute({
			user: userFullData as IUserFullData
		});

		setIsAllowedToAccessRoute(isAllowed);
		setIsPermissionCheckComplete(true);

		// Redirect unauthorized users to 404
		if (!isAllowed) {
			router.replace(
				getRouteWithLocale({route: PUBLIC_ROUTES.NOT_FOUND})
			);
		}
	}, [userFullData, pathname]);

	return {
		isAllowedToAccessRoute,
		isPermissionCheckComplete
	};
};
