import React, {ReactNode} from 'react';
import {Box, Group} from '@mantine/core';
import MainLayoutHeaderUserMenu from './main-layout-header-user-menu';
import MainLayoutHeaderUserMenuMobile from '@users/_lib/components/main-layout/main-layout-header/main-layout-header-user-menu-mobile';
import {KbLanguageSelector} from '@bloovo/web-core/ui';
import {useCurrentUser} from '@/providers/current-user-provider';
import {canShowNotificationComponent} from '@notifications/_lib/utils/notifications';
import NotificationsMenu from '@notifications/_lib/notifications-menu/notifications-menu';

const MainLayoutHeaderActionsBar = (): ReactNode => {
	const {type: userType} = useCurrentUser()?.user || {};

	return (
		<Group>
			<KbLanguageSelector />
			{/* <MainLayoutHeaderMessages /> */}
			{canShowNotificationComponent({userType}) && <NotificationsMenu />}
			<Box ps={{lg: 'md'}} visibleFrom="sm">
				<MainLayoutHeaderUserMenu />
			</Box>
			<Box ps={{lg: 'xl'}} hiddenFrom="sm">
				<MainLayoutHeaderUserMenuMobile />
			</Box>
		</Group>
	);
};

export default MainLayoutHeaderActionsBar;
