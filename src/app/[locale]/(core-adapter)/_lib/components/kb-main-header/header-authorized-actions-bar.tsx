import React, {ReactNode} from 'react';
import {Box, Group} from '@mantine/core';
import HeaderUserMenu from './header-user-menu/header-user-menu';
import HeaderUserMenuMobileDrawer from '@core-adapter/_lib/components/kb-main-header/header-user-menu/header-user-menu-mobile-drawer';
import NotificationsMenu from '@notifications/_lib/notifications-menu/notifications-menu';
import {HeaderLanguageSelector} from './header-language-selector';
import HeaderHelpMessages from './header-help-message';

const HeaderAuthorizedActionsBar = (): ReactNode => {
	return (
		<Group gap="xs">
			<Box visibleFrom="md" pe="md">
				<HeaderLanguageSelector />
			</Box>
			<NotificationsMenu />
			<HeaderHelpMessages />
			<Box ps="md" visibleFrom="md">
				<HeaderUserMenu />
			</Box>
			<Box hiddenFrom="md">
				<HeaderUserMenuMobileDrawer />
			</Box>
		</Group>
	);
};

export default HeaderAuthorizedActionsBar;
