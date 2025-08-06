'use client';

import {usePathname, useRouter} from 'next/navigation';
import {useEffect, useState} from 'react';
import {getLocalStorage} from '@core-adapter/_lib/utils/client-storage-management';
import {isAllowedRoute} from '../../utils/authorization-managment';
import {PUBLIC_ROUTES} from '@public-module/_lib/constants/constant';
import {IUserLoginData} from '@users/_lib/models/user-data.interface';

export const RouteGuard = ({
	children
}: {
	children: React.ReactNode;
}): React.ReactNode => {
	const pathname = usePathname();
	const router = useRouter();
	const [allowed, setAllowed] = useState(false);
	const [checked, setChecked] = useState(false); // ensures check is completed

	useEffect(() => {
		const user = getLocalStorage({
			name: 'user'
		}) || {
			user: null
		};

		const access = isAllowedRoute({
			pathname,
			user: (user as {user: IUserLoginData}).user
		});

		if (!access) {
			router.replace(PUBLIC_ROUTES.NOT_FOUND);
		} else {
			setAllowed(true);
		}

		setChecked(true); // mark as checked, regardless of allowed or not
	}, [pathname]);

	// Don't render until check is complete and access is allowed
	if (!checked || !allowed) return null;

	return <>{children}</>;
};
