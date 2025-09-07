import React, {ReactNode} from 'react';
import {Box, Flex} from '@mantine/core';
import HeaderUserMenu from './header-user-menu/header-user-menu';
import HeaderUserMenuMobileDrawer from '@theme/_lib/components/kb-main-header/header-user-menu/header-user-menu-mobile-drawer';
import NotificationsMenu from '@notifications/_lib/notifications-menu/notifications-menu';
import {HeaderLanguageSelector} from './header-language-selector';
import HeaderHelpMessages from './header-help-message';

const HeaderAuthorizedActionsBar = (): ReactNode => {
	return (
		<Flex align="center" gap="md" h="100%">
			<Box visibleFrom="md">
				<HeaderLanguageSelector />
			</Box>
			<NotificationsMenu />
			<HeaderHelpMessages />
			<Box visibleFrom="md">
				<HeaderUserMenu />
			</Box>
			<Box hiddenFrom="md">
				<HeaderUserMenuMobileDrawer />
			</Box>
		</Flex>
	);
};

export default HeaderAuthorizedActionsBar;
