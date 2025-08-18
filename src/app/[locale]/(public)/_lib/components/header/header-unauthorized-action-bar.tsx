'use client';

import {Box, Flex, Group} from '@mantine/core';
import MainLayoutHeaderUnauthorizedUserMenuMobile from '@users/_lib/components/main-layout/main-layout-header/main-layout-header-unauthorized-user-menu-mobile';
import {HeaderLanguageSelector} from './header-language-selector';
import HeaderUnauthorizedLinks from './header-unauthorized-links';

const HeaderUnauthorizedActionBar: React.FC = () => {
	return (
		<Flex columnGap="md" gap="lg" wrap="nowrap" align="center">
			<Group gap="lg" visibleFrom="sm" w="100%">
				<HeaderUnauthorizedLinks />
			</Group>
			<Box hiddenFrom="sm">
				<MainLayoutHeaderUnauthorizedUserMenuMobile />
			</Box>
			<Box visibleFrom="sm">
				<HeaderLanguageSelector />
			</Box>
		</Flex>
	);
};

export default HeaderUnauthorizedActionBar;
