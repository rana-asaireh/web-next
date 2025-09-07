'use client';

import {useLayoutEffect, useState} from 'react';
import {usePathname, useRouter} from 'next/navigation';
import {PUBLIC_ROUTES} from '@public-module/_lib/constants/constant';
import {IUserLoginData} from '@users/_lib/models/user-data.interface';
import {isAllowedRoute} from '@auth/_lib/utils/authorization-managment';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';

export const useLayoutGuard = ({
	userLightData,
	permissions
}: {
	userLightData: IUserLoginData | undefined;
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
			user: {...userLightData, permissions} as IUserLoginData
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
