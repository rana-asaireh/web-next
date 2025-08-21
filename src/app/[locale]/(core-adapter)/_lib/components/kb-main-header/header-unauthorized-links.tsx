import React, {ReactNode} from 'react';
import {Group, Text} from '@mantine/core';
import {usePathname} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {getAuthLinks} from '@core-adapter/_lib/utils/header';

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

	const authLinks = getAuthLinks({t});

	return (
		<Group className="auth-buttons-container">
			{authLinks?.map(({href, label, className}) => {
				if (isActivePath({path: href})) return null;

				return (
					<KbLink key={href} underline="hover" href={href}>
						<Text
							fz={size}
							c="misc.6"
							onClick={onClose}
							className={className}
						>
							{label}
						</Text>
					</KbLink>
				);
			})}
		</Group>
	);
};

export default HeaderUnauthorizedLinks;
