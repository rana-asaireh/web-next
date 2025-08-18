import React, {ReactNode} from 'react';
import {ROUTES} from '@auth/_lib/constants/constants';
import {Box, Text} from '@mantine/core';
import {usePathname} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';

const HeaderUnauthorizedLinks = ({
	size = 'md',
	onClose
}: {
	size?: string;
	onClose?: () => void;
}): ReactNode => {
	const t = useTranslations('auth');
	const pathname = usePathname();
	const isActivePath = ({path}: {path: string}) =>
		pathname === getRouteWithLocale({route: path});

	const authLinks = [
		{path: ROUTES.LOGIN, label: t('sign_in'), className: 'btn login-btn'},
		{
			path: ROUTES.SIGN_UP,
			label: t('register'),
			className: 'btn signup-btn'
		}
	];

	return (
		<Box className="auth-buttons-container">
			{authLinks?.map(({path, label, className}) => {
				const href = getRouteWithLocale({route: path});
				if (isActivePath({path})) return null;

				return (
					<KbLink key={path} underline="hover" href={href}>
						<Text
							fz={size}
							c={LAYOUT_COLORS.HEADING}
							onClick={onClose}
							className={className}
						>
							{label}
						</Text>
					</KbLink>
				);
			})}
		</Box>
	);
};

export default HeaderUnauthorizedLinks;
