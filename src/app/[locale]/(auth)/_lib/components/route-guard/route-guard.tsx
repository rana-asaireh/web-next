'use client';

import {usePathname, useRouter} from 'next/navigation';
import {ReactNode, useEffect, useState} from 'react';
import {isAllowedRoute} from '../../utils/authorization-managment';
import {excludeLocaleFromPath} from '@core-adapter/_lib/utils/general';
import {locales} from '@/i18n/i18n-config';
import {getLocalStorage} from '@core-adapter/_lib/utils/client-storage-management';
import {ILoginReturnedData} from '@users/_lib/models/employer-login-data.interface';

const RouteGuard = ({children}: {children: React.ReactNode}): ReactNode => {
	const user = (getLocalStorage({name: 'user'}) as ILoginReturnedData) || {
		user: null
	};
	const pathname = usePathname();
	const router = useRouter();
	const [allowed, setAllowed] = useState<boolean>(true);

	useEffect(() => {
		if (user) {
			const access = isAllowedRoute({
				pathname: excludeLocaleFromPath({pathname, locales}),
				user: user?.user
			});
			if (!access) {
				setAllowed(false);
				router.replace('/404');
			}
		}
	}, [pathname, user]);

	if (!user) return null;
	if (!allowed) return null;

	return <>{children}</>;
};

export default RouteGuard;
