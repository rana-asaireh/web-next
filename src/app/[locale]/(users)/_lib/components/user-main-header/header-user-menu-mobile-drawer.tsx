'use client';

import React, {ReactNode} from 'react';
import {Group, Box} from '@mantine/core';
import {useDisclosure} from '@mantine/hooks';
import {KbDrawer} from '@bloovo/web-core/ui';
import {useCurrentUserContext} from '@providers/current-user-provider';
import HeaderUserMenuAvatar from './header-user-menu-avatar';
import {useHeaderUserMenu} from '@users/_lib/hooks/use-header-user-menu';
import HeaderUserMenuMobileHeaderDrawer from './header-user-menu-mobile-header-drawer';
import {handleMenuItemClick} from '@theme/_lib/utils/header';
import HeaderUserMenuList from './header-user-menu-list';
import {HeaderLanguageSelector} from '@theme/_lib/components/kb-main-header/header-language-selector';
import SubscriptionExpiry from '@theme/_lib/components/kb-main-header/subscription-expiry';

const HeaderUserMenuMobileDrawer = (): ReactNode => {
	const [opened, {open, close}] = useDisclosure(false);
	const [subMenuOpened, {toggle: toggleSubMenu}] = useDisclosure(false);
	const {userLightData, loading} = useCurrentUserContext();
	const {profile_picture} = userLightData || {};
	const {userMenuItems, userRoles} = useHeaderUserMenu();

	return (
		<>
			<Group gap="sm" onClick={open} className="cursor-pointer">
				<HeaderUserMenuAvatar profilePicture={profile_picture} isApiLoading={loading} withArrow={false} />
			</Group>
			<KbDrawer onClose={close} withHeader={false} opened={opened} size="sm">
				<HeaderUserMenuMobileHeaderDrawer close={close} userRoles={userRoles} />
				<Box p="md" style={{'--cutout-card-bg': 'var(--mantine-color-white)'}}>
					<SubscriptionExpiry />
					<HeaderUserMenuList
						menuItems={userMenuItems}
						onItemClick={(action) => handleMenuItemClick(action, close)}
						onSubMenuToggle={(key) => {
							if (key === 'delegations') {
								toggleSubMenu();
							}
						}}
						openedSubMenuKey={subMenuOpened ? 'delegations' : undefined}
						isMobile={true}
						showDividers={true}
					/>
					<Box mt="lg">
						<HeaderLanguageSelector />
					</Box>
				</Box>
			</KbDrawer>
		</>
	);
};

export default HeaderUserMenuMobileDrawer;
