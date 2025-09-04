'use client';

import {useEffect} from 'react';
import {usePathname, useSearchParams} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {showWarningToast} from '@bloovo/web-core/utils';

const KbToastTrigger = (): null => {
	const t = useTranslations('auth');
	const pathname = usePathname();
	const searchParams = useSearchParams();
	// isFirstTime is back with set password email link to differentiate
	// between forget password and set password for the first time (ex: employee)
	const isFirstTime = searchParams.get('isFirstTime');
	const accessToken = useCurrentUserContext()?.userLightData?.accessToken;

	useEffect(() => {
		//TODO: to be more customizable
		if (accessToken && isFirstTime) {
			showWarningToast({
				title: t('activation_cant_done'),
				message: t('activation_cant_done_message'),
				t
			});
		}
	}, [pathname, accessToken]);

	return null;
};

export default KbToastTrigger;
