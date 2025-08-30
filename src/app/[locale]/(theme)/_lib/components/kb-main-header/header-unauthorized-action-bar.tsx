'use client';

import {Box, Flex, Group} from '@mantine/core';
import HeaderUnauthorizedMobileDrawer from '@theme/_lib/components/kb-main-header/header-unauthorized-mobile-drawer';
import {HeaderLanguageSelector} from './header-language-selector';
import HeaderUnauthorizedLinks from './header-unauthorized-links';

const HeaderUnauthorizedActionBar: React.FC = () => {
	return (
		<Flex columnGap="md" gap="lg" wrap="nowrap" align="center">
			<Group visibleFrom="sm" gap="lg" w="100%">
				<HeaderUnauthorizedLinks />
			</Group>
			<Box hiddenFrom="sm">
				<HeaderUnauthorizedMobileDrawer />
			</Box>
			<Box visibleFrom="sm">
				<HeaderLanguageSelector />
			</Box>
		</Flex>
	);
};

export default HeaderUnauthorizedActionBar;
