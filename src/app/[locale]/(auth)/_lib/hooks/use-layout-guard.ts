'use client';

import {useLayoutEffect, useState} from 'react';
import {usePathname, useRouter} from 'next/navigation';
import {PUBLIC_ROUTES} from '@public-module/_lib/constants/constant';
import {IUserLoginData} from '@users/_lib/models/user-data.interface';
import {isAllowedRoute} from '@auth/_lib/utils/authorization-managment';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {useCurrentUser} from '@users/_lib/hooks/use-current-user';

export const useLayoutGuard = (): {
	isAllowedToAccessRoute: boolean;
	user: IUserLoginData | undefined;
	loading: boolean;
	permissions: string[];
} => {
	const {
		currentUserPermissions: permissions,
		userLightData: user,
		fetchUserLightData: fetchUserData,
		loading
	} = useCurrentUser();
	const [isAllowedToAccessRoute, setIsAllowedToAccessRoute] = useState(false);
	const pathname = usePathname();
	const router = useRouter();

	useLayoutEffect(() => {
		fetchUserData();
	}, [pathname]);

	useLayoutEffect(() => {
		const isAllowed = isAllowedRoute({
			pathname,
			user: {...user, permissions} as IUserLoginData
		});

		setIsAllowedToAccessRoute(isAllowed);
		if (user && !isAllowed) {
			router.replace(
				getRouteWithLocale({route: PUBLIC_ROUTES.NOT_FOUND})
			);
		}
	}, [user]);

	return {isAllowedToAccessRoute, user, loading, permissions};
};
