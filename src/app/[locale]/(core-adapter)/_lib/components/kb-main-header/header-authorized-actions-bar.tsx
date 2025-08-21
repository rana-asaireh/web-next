import React, {ReactNode} from 'react';
import {Box, Group} from '@mantine/core';
import HeaderUserMenu from './header-user-menu';
import HeaderUserMenuMobileDrawer from '@core-adapter/_lib/components/kb-main-header/header-user-menu-mobile-drawer';
import {useCurrentUser} from '@/providers/current-user-provider';
import {canShowNotificationComponent} from '@notifications/_lib/utils/notifications';
import NotificationsMenu from '@notifications/_lib/notifications-menu/notifications-menu';
import {HeaderLanguageSelector} from './header-language-selector';
import HeaderHelpMessages from './header-help-message';

const HeaderAuthorizedActionsBar = (): ReactNode => {
	const {type: userType} = useCurrentUser()?.user || {};

	return (
		<Group gap="xs">
			<Box visibleFrom="md" pe="md">
				<HeaderLanguageSelector />
			</Box>
			{canShowNotificationComponent({userType}) && <NotificationsMenu />}
			<HeaderHelpMessages />
			<Box ps="md" visibleFrom="md">
				<HeaderUserMenu />
			</Box>
			<Box ps={{lg: 'xl'}} hiddenFrom="md">
				<HeaderUserMenuMobileDrawer />
			</Box>
		</Group>
	);
};

export default HeaderAuthorizedActionsBar;
