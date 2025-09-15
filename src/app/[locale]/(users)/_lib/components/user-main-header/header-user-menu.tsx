'use client';

import React, {ReactNode} from 'react';
import {Group, Menu, MenuDropdown, MenuTarget} from '@mantine/core';
import {useDisclosure} from '@mantine/hooks';
import {useCurrentUserContext} from '@providers/current-user-provider';
import HeaderUserMenuInfo from './header-user-menu-info';
import HeaderUserMenuAvatar from './header-user-menu-avatar';
import {
	IAdminUserData,
	IJobseekerUserData
} from '@users/_lib/models/user-data.interface';
import {useHeaderUserMenu} from './hooks/use-header-user-menu';
import {handleMenuItemClick} from '@theme/_lib/utils/header';
import HeaderUserMenuList from './shared/header-user-menu-list';

const HeaderUserMenu = (): ReactNode => {
	const {userFullData, loading} = useCurrentUserContext();
	const {full_name, profile_picture, delegatee} = (userFullData ||
		{}) as IAdminUserData & IJobseekerUserData;
	const {userMenuItems, userRoles} = useHeaderUserMenu({user: userFullData});
	const name = delegatee?.full_name || full_name;

	const [opened, {toggle, close}] = useDisclosure(false);

	return (
		<Menu width="target" offset={20} onClose={close}>
			<MenuTarget>
				<Group gap="md" className="cursor-pointer">
					<HeaderUserMenuInfo
						userName={name || ''}
						userRoles={userRoles}
						isLoading={loading}
					/>
					<HeaderUserMenuAvatar
						profilePicture={profile_picture}
						isApiLoading={loading}
					/>
				</Group>
			</MenuTarget>
			<MenuDropdown top="83px" p="0" miw={230}>
				<HeaderUserMenuList
					menuItems={userMenuItems}
					onItemClick={(action) => handleMenuItemClick(action, close)}
					onSubMenuToggle={(key) => {
						if (key === 'delegations') {
							toggle();
						}
					}}
					openedSubMenuKey={opened ? 'delegations' : undefined}
					isMobile={false}
					showDividers={true}
				/>
			</MenuDropdown>
		</Menu>
	);
};

export default HeaderUserMenu;
