import React, {ReactNode} from 'react';
import JbLink from '@core/ui/components/jb-link/jb-link';
import {ROUTES} from '@auth/_lib/constants/constants';
import {Text} from '@mantine/core';
import {getActiveLinkStyle} from '@core/utils/links';
import {usePathname} from 'next/navigation';
import {useTranslations} from 'next-intl';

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
	const employerSignupLinkStyle = getActiveLinkStyle({
		href: ROUTES.EMPLOYER_REGISTER,
		pathname
	});

	return (
		<>
			<JbLink href={ROUTES.LOGIN}>
				<Text fz={size} c={loginLinkStyle} onClick={onClose}>
					{t('sign_in')}
				</Text>
			</JbLink>
			<JbLink href={ROUTES.SIGN_UP}>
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
			</JbLink>
		</>
	);
};

export default AuthUnauthorizedLinks;
