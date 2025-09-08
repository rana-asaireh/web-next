'use client';

import React, {ReactNode} from 'react';
import {
	Box,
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
import {
	IAdminUserData,
	IJobseekerUserData
} from '@users/_lib/models/user-data.interface';
import {IconChevronUp, IconChevronDown} from '@tabler/icons-react';
import {useHeaderUserMenu} from './hooks/use-header-user-menu';
import {useHeaderLgMenu} from './hooks/use-header-lg-menu';
import {IUserMenuItem} from '@theme/_lib/model/header.interface';
import {useLocale} from 'next-intl';

const HeaderUserMenu = (): ReactNode => {
	const {userFullData, userLightData, loading} = useCurrentUserContext();
	const {full_name, profile_picture, delegatee} = (userLightData ||
		{}) as IAdminUserData & IJobseekerUserData;
	const {userMenuItems, userRoles} = useHeaderUserMenu({user: userFullData});
	const {expandedKey, handleMenuItemClick, resetExpandedKey, getMenuItems} =
		useHeaderLgMenu();
	const locale = useLocale();
	const fontWeight = locale === 'ar' ? '700' : '500'; // fontweight in arabic is different in english
	const name = delegatee?.full_name || full_name;

	const menuItemProps = {
		p: 'md',
		fz: 'md',
		fw: '500'
	};

	// Extract menu item components for better performance
	//some of props value are fixed to be identical with master design..
	const RegularMenuItem = React.memo(
		({
			item,
			rightSection,
			isSubMenuItem,
			onClick
		}: {
			item: Partial<IUserMenuItem>;
			rightSection?: React.ReactNode;
			isSubMenuItem?: boolean;
			onClick?: () => void;
		}) => (
			<>
				<MenuItem
					{...menuItemProps}
					leftSection={item.icon}
					rightSection={rightSection}
					onClick={onClick ?? item.onClick}
					{...(isSubMenuItem
						? {py: '8px', px: 'md'}
						: {px: '14px', py: '15px'})}
					{...(onClick && {
						style: {cursor: 'pointer', userSelect: 'none'},
						closeMenuOnClick: false
					})}
				>
					<Text
						fs="16px"
						{...((!isSubMenuItem || item.key === 'mainAccount') && {
							fw: fontWeight
						})}
						{...(isSubMenuItem ? {fz: '15px'} : {ps: 'sm'})}
					>
						{item.label}
					</Text>
				</MenuItem>
			</>
		)
	);
	RegularMenuItem.displayName = 'RegularMenuItem';

	return (
		<Menu width="target" offset={20} onClose={resetExpandedKey}>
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
				{getMenuItems(userMenuItems).map((item) => {
					if (!item) return null;
					const {hasSubItems, isLast, arrowDirection, ...menuItem} =
						item;

					return (
						<React.Fragment key={menuItem.key}>
							<RegularMenuItem
								item={menuItem}
								onClick={
									hasSubItems
										? () =>
											handleMenuItemClick(
												menuItem.key
											)
										: menuItem.onClick
								}
								{...(hasSubItems && {
									rightSection:
										arrowDirection === 'up' ? (
											<IconChevronUp size="18px" />
										) : (
											<IconChevronDown size="18px" />
										)
								})}
							/>
							{hasSubItems &&
								expandedKey === menuItem.key &&
								(menuItem.subItems ?? []).map((subItem) => (
									<Box key={subItem.key}>
										<RegularMenuItem
											item={subItem}
											isSubMenuItem={true}
										/>
									</Box>
								))}
							{!isLast && <MenuDivider m="0" />}
						</React.Fragment>
					);
				})}
			</MenuDropdown>
		</Menu>
	);
};

export default HeaderUserMenu;
