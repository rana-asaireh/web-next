import React, {ReactNode} from 'react';
import {ROUTES} from '@auth/_lib/constants/constants';
import {Text} from '@mantine/core';
import {usePathname} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {getActiveLinkStyle} from '@bloovo/web-core/utils';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';
import {useRouteWithLocale} from '@core-adapter/_lib/hooks/use-route-with-locale';

const AuthUnauthorizedLinks = ({
	size = 'lg',
	onClose
}: {
	size?: string;
	onClose?: () => void;
}): ReactNode => {
	const t = useTranslations('auth');
	const pathname = usePathname();
	const loginLinkStyle = getActiveLinkStyle({href: ROUTES.LOGIN, pathname});
	const signupLinkStyle = getActiveLinkStyle({
		href: ROUTES.SIGN_UP,
		pathname
	});
	const registerLinkStyle = getActiveLinkStyle({
		href: ROUTES.SIGN_UP,
		pathname
	});

	return (
		<>
			<KbLink href={useRouteWithLocale({route: ROUTES.LOGIN})}>
				<Text fz={size} c={loginLinkStyle} onClick={onClose}>
					{t('sign_in')}
				</Text>
			</KbLink>
			<KbLink href={useRouteWithLocale({route: ROUTES.SIGN_UP})}>
				<Text
					onClick={onClose}
					fz={size}
					c={
						global?.window &&
						window?.location?.href?.includes(ROUTES.SIGN_UP)
							? registerLinkStyle
							: signupLinkStyle
					}
				>
					{t('register')}
				</Text>
			</KbLink>
		</>
	);
};

export default AuthUnauthorizedLinks;
