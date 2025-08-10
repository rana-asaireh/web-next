'use client';

import {usePathname, useRouter} from 'next/navigation';
import {useLayoutEffect, useState} from 'react';
import {ILoginReturnedData} from '@users/_lib/models/employer-login-data.interface';
import {isAllowedRoute} from '../../utils/authorization-managment';
import {PUBLIC_ROUTES} from '@public-module/_lib/constants/constant';
import {getLocalStorage} from '@bloovo/web-core/utils';

/**
 * RouteGuard component ensures that only authorized users can access specific routes.
 * It checks if the current user has permission to access the route based on the `pathname` and the user's data stored in localStorage.
 * If the user is not authorized, they are redirected to the "404 Not Found" page.
 *
 * This component ensures that access control is checked synchronously before rendering the children components.
 *
 * @param {React.ReactNode} children - The child components that should be rendered if the user has permission to access the route.
 *
 * @returns {React.ReactNode | null} - Returns `null` if access is denied; otherwise, renders the children components.
 *
 * @example
 * ```tsx
 * <RouteGuard>
 *   <SomeProtectedPage />
 * </RouteGuard>
 * ```
 */

export const RouteGuard = ({
	children
}: {
	children: React.ReactNode;
}): React.ReactNode => {
	const pathname = usePathname();
	const router = useRouter();
	const [isAllowedToAccessRoute, setIsAllowedToAccessRoute] = useState(false);

	useLayoutEffect(() => {
		const user = (getLocalStorage({
			name: 'user'
		}) as ILoginReturnedData) || {
			user: null
		};

		const isAllowedToAccessCurrentRoute = isAllowedRoute({
			pathname,
			user: user.user
		});

		if (!isAllowedToAccessCurrentRoute) {
			router.replace(PUBLIC_ROUTES.NOT_FOUND);
		} else {
			setIsAllowedToAccessRoute(true);
		}
	}, [pathname, router]);

	if (!isAllowedToAccessRoute) return null;

	return <>{children}</>;
};
