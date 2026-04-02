'use client';

import {useLayoutEffect, useState} from 'react';
import {usePathname, useRouter, useSearchParams} from 'next/navigation';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {excludeLocaleFromPath, isPageInList} from '@core-adapter/_lib/utils/general';
import {
	isAllowedToAccessProtectedRoute,
	isPublicRestrictedRoute,
	isPublicRoute,
	redirectToDefaultPage
} from '@auth/_lib/utils/routes-management';

import {AUTH_ROUTES, PUBLIC_RESTRICTED_ROUTES} from '@auth/_lib/constants/routes.constants';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {setSessionStorage} from '@bloovo/web-core/utils';
import {hasUserInStorage} from '@core-adapter/_lib/utils/client-storage-managment';
import {ANGULAR_ROUTES} from '@core-adapter/_lib/constant/angular-routes';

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
	userFullData,
	isWebSiteSettingsLoaded
}: {
	userFullData: IUserFullData | undefined;
	isWebSiteSettingsLoaded?: boolean;
}): {
	isAllowedToAccessRoute: boolean;
	isPermissionCheckComplete: boolean;
} => {
	const [isAllowedToAccessRoute, setIsAllowedToAccessRoute] = useState(false);
	const {settings: websiteSettings} = useWebsiteSettings();

	// Track when permission evaluation is complete to prevent content flash
	const [isPermissionCheckComplete, setIsPermissionCheckComplete] = useState(false);
	const pathname = usePathname();
	const router = useRouter();
	const pathnameWithoutLocale = excludeLocaleFromPath({
		pathname
	});
	const searchParams = useSearchParams();

	const isPublic = isPublicRoute({pathname: pathnameWithoutLocale});

	const isAuthPage = isPageInList({
		pagesList: AUTH_ROUTES,
		pathname: pathnameWithoutLocale
	});

	const isPublicRestricted = isPublicRestrictedRoute({pathname: pathnameWithoutLocale});

	const handleUnauthorizedRedirect = () => {
		setSessionStorage({
			name: 'routeToRedirect',
			value: `${pathname}${window.location.search}`,
			withStringify: false
		});
		if (userFullData?.accessToken) {
			redirectToDefaultPage({
				userType: userFullData?.type,
				router
			});
		} else {
			router.replace(ANGULAR_ROUTES.AUTH);
		}
	};

	if (pathnameWithoutLocale === '' || pathnameWithoutLocale === '/') {
		router.replace('/');
	} //TODO: to be reomved after implementing Landing page

	useLayoutEffect(() => {
		if (!isWebSiteSettingsLoaded) {
			setIsPermissionCheckComplete(false);

			return;
		}
		// Public routes are always accessible
		// Auth-restricted pages are accessible only if user is not logged in
		if (isPublic || isAuthPage) {
			setIsAllowedToAccessRoute(true);
			setIsPermissionCheckComplete(true);

			return;
		}

		// Public restricted pages — check permissions (but wait for user data if loading)
		if (isPublicRestricted) {
			if (!userFullData?._id && hasUserInStorage()) {
				setIsPermissionCheckComplete(false);

				return;
			}
			const isAllowed = isAllowedToAccessProtectedRoute({
				user: (userFullData || {}) as IUserFullData,
				pathName: pathname,
				websiteSettings,
				searchParams,
				routes: PUBLIC_RESTRICTED_ROUTES
			});

			setIsAllowedToAccessRoute(isAllowed);
			setIsPermissionCheckComplete(true);
			if (!isAllowed) handleUnauthorizedRedirect();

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
			user: userFullData as IUserFullData,
			pathName: pathname,
			websiteSettings,
			searchParams
		});

		setIsAllowedToAccessRoute(isAllowed);
		setIsPermissionCheckComplete(true);

		// Redirect unauthorized users to 404
		if (!isAllowed) handleUnauthorizedRedirect();
	}, [userFullData, pathname, isPublic, isAuthPage, websiteSettings, isWebSiteSettingsLoaded]);

	return {
		isAllowedToAccessRoute,
		isPermissionCheckComplete
	};
};
