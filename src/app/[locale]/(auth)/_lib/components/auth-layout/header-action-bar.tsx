'use client';

import {Box, Group} from '@mantine/core';
import {usePathname} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {canShowLoginAndRegisterButtons} from '@auth/_lib/utils/auth-layout';
import {logout} from '@auth/_lib/utils/authorization-managment';
import MainLayoutHeaderUnauthorizedUserMenuMobile from '@users/_lib/components/main-layout/main-layout-header/main-layout-header-unauthorized-user-menu-mobile';
import AuthUnauthorizedLinks from '@auth/_lib/components/auth-layout/auth-unauthorized-links';
import {IKbButton, KbButton, KbLanguageSelector} from '@bloovo/web-core/ui';

const HeaderActionBar: React.FC = () => {
	const pathname = usePathname();
	const t = useTranslations('auth');
	const canShowAuthLink = canShowLoginAndRegisterButtons({pathname});

	const logoutButtonSchema: IKbButton = {
		label: t('logout'),
		variant: 'default',
		fullWidth: false
	};

	return (
		<Group gap="lg">
			{canShowAuthLink && (
				<>
					<Group gap="lg" visibleFrom="sm">
						<AuthUnauthorizedLinks size="xl" />
					</Group>
					<Box hiddenFrom="sm">
						<MainLayoutHeaderUnauthorizedUserMenuMobile />
					</Box>
				</>
			)}
			<KbLanguageSelector />
			{!canShowAuthLink && (
				<KbButton
					schema={logoutButtonSchema}
					onClick={() => logout()}
				></KbButton>
			)}
		</Group>
	);
};

export default HeaderActionBar;
