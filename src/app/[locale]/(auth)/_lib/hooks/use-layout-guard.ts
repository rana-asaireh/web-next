'use client';

import {useLayoutEffect, useState} from 'react';
import {usePathname, useRouter} from 'next/navigation';
import {PUBLIC_ROUTES} from '@public-module/_lib/constants/constant';
import {
	IUserLightData,
	IUserLightDataWithPermissions
} from '@users/_lib/models/user-data.interface';
import {isAllowedRoute} from '@auth/_lib/utils/authorization-managment';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';

/**
 * Custom React hook to guard access to application routes based on the current user's
 * permissions and route authorization rules.
 *
 * @param {Object} params - The parameters object.
 * @param {IUserLoginData | undefined} params.userLightData - Basic user information (e.g. id, type, etc.).
 * @param {string[]} params.permissions - List of permissions assigned to the user.
 *
 * @returns {Object} - An object containing:
 * - {boolean} isAllowedToAccessRoute - Indicates whether the current user is authorized
 *   to access the current route.
 *
 * @description
 * This hook determines if the user has access to the current route:
 * 1. Retrieves the current pathname from Next.js navigation.
 * 2. Uses `isAllowedRoute` to check if the route is permitted for the user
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
 * if (!isAllowedToAccessRoute) {
 *   return <LoadingSpinner />; // Or null until redirect happens
 * }
 *
 * return <UserProvider>{children}</UserProvider>;
 * ```
 */

export const useLayoutGuard = ({
	userLightData,
	permissions
}: {
	userLightData: IUserLightData | undefined;
	permissions: string[];
}): {
	isAllowedToAccessRoute: boolean;
} => {
	const [isAllowedToAccessRoute, setIsAllowedToAccessRoute] = useState(false);
	const pathname = usePathname();
	const router = useRouter();

	useLayoutEffect(() => {
		const isAllowed = isAllowedRoute({
			pathname,
			user: {
				...userLightData,
				permissions
			} as IUserLightDataWithPermissions
		});

		setIsAllowedToAccessRoute(isAllowed);
		if (userLightData && !isAllowed) {
			router.replace(
				getRouteWithLocale({route: PUBLIC_ROUTES.NOT_FOUND})
			);
		}
	}, [userLightData, permissions, pathname]);

	return {
		isAllowedToAccessRoute
	};
};
