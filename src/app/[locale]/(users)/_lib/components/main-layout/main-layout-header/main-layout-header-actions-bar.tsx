import React, {ReactNode} from 'react';
import {Box, Group} from '@mantine/core';
import JbLanguageSelector from '@/core/ui/components/jb-language-selector/jb-language-selector';
import MainLayoutHeaderUserMenu from './main-layout-header-user-menu';
import MainLayoutHeaderUserMenuMobile from '@users/_lib/components/main-layout/main-layout-header/main-layout-header-user-menu-mobile';

const MainLayoutHeaderActionsBar = (): ReactNode => {
	return (
		<Group>
			<JbLanguageSelector />
			{/* <MainLayoutHeaderMessages />
			<MainLayoutHeaderNotifications /> */}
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
