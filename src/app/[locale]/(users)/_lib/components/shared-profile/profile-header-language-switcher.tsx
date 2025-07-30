'use client';

import React from 'react';
import {useLocale} from 'next-intl';
import {Box} from '@mantine/core';
import {useScreen} from '@bloovo/web-core/hooks';
import {KbLanguageSelector} from '@bloovo/web-core/ui';
import MainLayoutHeaderUserMenuMobileLanguageSelect from '@users/_lib/components/main-layout/main-layout-header/main-layout-header-user-menu-mobile-language-select/main-layout-header-user-menu-mobile-language-select';
import usePublicLayoutDrawer from '@public-module/_lib/components/public-layout/hooks/use-public-layout-drawer';

const ProfileHeaderLanguageSwitcher: React.FC = () => {
	const {languages} = usePublicLayoutDrawer();
	const locale = useLocale();
	const {isSmallScreen} = useScreen();

	return (
		<>
			{!isSmallScreen && <KbLanguageSelector />}

			{isSmallScreen && (
				<Box c="#fff">
					<MainLayoutHeaderUserMenuMobileLanguageSelect
						value={locale}
						data={languages}
					/>
				</Box>
			)}
		</>
	);
};

export default ProfileHeaderLanguageSwitcher;
