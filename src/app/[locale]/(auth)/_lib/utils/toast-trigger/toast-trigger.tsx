'use client';

import {useEffect} from 'react';
import {usePathname, useSearchParams} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {showWarningToast} from '@bloovo/web-core/utils';

/**
 * KbToastTrigger Component
 *
 * A client-side React component that automatically triggers a warning toast
 * based on URL query parameters and the user's authentication state.
 *
 * Functionality:
 * - Watches the current pathname and user access token.
 * - Reads the `isFirstTime` query parameter from the URL to detect
 *   when a user is accessing the app for the first time (via set password link).
 * - If both `accessToken` and `isFirstTime` are present, it shows a warning toast
 *   informing the user that account activation cannot be completed.
 *
 * Notes:
 * - Uses `next-intl` for translated messages.
 * - Uses `next/navigation` hooks (`usePathname`, `useSearchParams`) to listen for
 *   route and query parameter changes.
 * - Utilizes the `useCurrentUserContext` provider for retrieving current user data.
 * - Toast appearance is handled by the shared `showWarningToast` utility.
 *
 * Returns:
 * - `null` since it has no UI — it only performs side effects.
 */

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
