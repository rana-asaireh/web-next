'use client';

import React, {ReactNode} from 'react';
import {
	Group,
	Menu,
	MenuDivider,
	MenuDropdown,
	MenuItem,
	MenuTarget,
	Text
} from '@mantine/core';
import {useCurrentUserContext} from '@providers/current-user-provider';
import HeaderUserMenuInfo from './header-user-menu-info';
import HeaderUserMenuAvatar from './header-user-menu-avatar';
import {useHeaderUserMenu} from '@theme/_lib/components/kb-main-header/header-user-menu/hooks/use-header-user-menu';
import {IUserMenuItem} from '@theme/_lib/model/header.interface';

const HeaderUserMenu = (): ReactNode => {
	const {userFullData, userLightData, loading} = useCurrentUserContext();
	const {full_name, profile_picture} = userLightData || {};
	const {userMenuItems, userRoles} = useHeaderUserMenu({user: userFullData});

	const menuItemProps = {
		p: 'md',
		fz: 'md',
		fw: '500'
	};

	// Extract menu item components for better performance
	const RegularMenuItem = React.memo(
		({
			item,
			isDivider
		}: {
			item: Partial<IUserMenuItem>;
			isDivider: boolean;
		}) => (
			<>
				<MenuItem
					{...menuItemProps}
					leftSection={item.icon}
					onClick={item.onClick}
				>
					<Text ps="sm">{item.label}</Text>
				</MenuItem>
				{isDivider && <MenuDivider m="0" />}
			</>
		)
	);
	RegularMenuItem.displayName = 'RegularMenuItem';

	return (
		<Menu width="target" offset={20}>
			<MenuTarget>
				<Group gap="md" className="cursor-pointer">
					<HeaderUserMenuInfo
						userName={full_name || ''}
						userRoles={userRoles}
						isLoading={loading}
					/>
					<HeaderUserMenuAvatar
						profilePicture={profile_picture}
						isApiLoading={loading}
					/>
				</Group>
			</MenuTarget>
			<MenuDropdown p="0" miw={230}>
				{userMenuItems.map((item, index) =>
					item.show && !item?.subItems?.length ? (
						<RegularMenuItem
							key={item?.key}
							item={item}
							isDivider={index < userMenuItems?.length - 1}
						/>
					) : (
						item.show && (
							<Menu.Sub width="target" key={item.key}>
								<Menu.Sub.Target>
									<Menu.Sub.Item
										{...menuItemProps}
										leftSection={item?.icon}
									>
										<Text ps="sm">{item.label}</Text>
									</Menu.Sub.Item>
								</Menu.Sub.Target>
								{index < userMenuItems?.length - 1 && (
									<MenuDivider m="0" />
								)}
								<Menu.Sub.Dropdown px="sm">
									{item?.subItems?.map((subItem, index) => (
										<RegularMenuItem
											key={subItem?.key}
											item={subItem}
											isDivider={
												!!item?.subItems &&
												index <
													(item.subItems.length ??
														0) -
														1
											}
										/>
									))}
								</Menu.Sub.Dropdown>
							</Menu.Sub>
						)
					)
				)}
			</MenuDropdown>
		</Menu>
	);
};

export default HeaderUserMenu;
