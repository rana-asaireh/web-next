import React, {ReactNode} from 'react';
import {ROUTES} from '@auth/_lib/constants/constants';
import {Text} from '@mantine/core';
import {usePathname} from 'next/navigation';
import {useLocale, useTranslations} from 'next-intl';
import {getActiveLinkStyle} from '@bloovo/web-core/utils';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';

const AuthUnauthorizedLinks = ({
	size = 'lg',
	onClose
}: {
	size?: string;
	onClose?: () => void;
}): ReactNode => {
	const t = useTranslations('auth');
	const pathname = usePathname();
	const locale = useLocale();
	const loginLinkStyle = getActiveLinkStyle({href: ROUTES.LOGIN, pathname});
	const signupLinkStyle = getActiveLinkStyle({
		href: ROUTES.SIGN_UP,
		pathname
	});
	const employerSignupLinkStyle = getActiveLinkStyle({
		href: ROUTES.EMPLOYER_REGISTER,
		pathname
	});

	return (
		<>
			<KbLink href={`/${locale}/${ROUTES.LOGIN}`}>
				<Text fz={size} c={loginLinkStyle} onClick={onClose}>
					{t('sign_in')}
				</Text>
			</KbLink>
			<KbLink href={`/${locale}/${ROUTES.SIGN_UP}`}>
				<Text
					onClick={onClose}
					fz={size}
					c={
						global?.window &&
						window?.location?.href?.includes(
							ROUTES.EMPLOYER_REGISTER
						)
							? employerSignupLinkStyle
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
