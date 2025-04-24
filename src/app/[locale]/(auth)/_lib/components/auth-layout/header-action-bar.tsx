'use client';

import {Box, Group} from '@mantine/core';
import {usePathname} from 'next/navigation';
import {useTranslations} from 'next-intl';
import JbLanguageSelector from '@/core/ui/components/jb-language-selector/jb-language-selector';
import {canShowLoginAndRegisterButtons} from '@auth/_lib/utils/auth-layout';
import JbButton from '@/core/ui/components/jb-button/jb-button';
import {IJbButton} from '@/core/ui/components/jb-button/models/jb-button.interface';
import {logout} from '@auth/_lib/utils/authorization-managment';
import MainLayoutHeaderUnauthorizedUserMenuMobile from '@users/_lib/components/main-layout/main-layout-header/main-layout-header-unauthorized-user-menu-mobile';
import AuthUnauthorizedLinks from '@auth/_lib/components/auth-layout/auth-unauthorized-links';

const HeaderActionBar: React.FC = () => {
	const pathname = usePathname();
	const t = useTranslations('auth');
	const canShowAuthLink = canShowLoginAndRegisterButtons({pathname});

	const logoutButtonSchema: IJbButton = {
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
			<JbLanguageSelector />
			{!canShowAuthLink && (
				<JbButton
					schema={logoutButtonSchema}
					onClick={() => logout()}
				></JbButton>
			)}
		</Group>
	);
};

export default HeaderActionBar;
