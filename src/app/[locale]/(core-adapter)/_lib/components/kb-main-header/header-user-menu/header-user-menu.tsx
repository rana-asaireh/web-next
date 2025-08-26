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
import {useCurrentUser} from '@providers/current-user-provider';
import HeaderUserInfo from './header-user-menu-info';
import HeaderUserMenuAvatar from './header-user-menu-avatar';
import {useHeaderUserMenu} from '@core-adapter/_lib/components/kb-main-header/header-user-menu/hooks/use-header-user-menu';
import {useHeaderLgMenu} from '@core-adapter/_lib/components/kb-main-header/header-user-menu/hooks/use-header-lg-menu';
import {IUserMenuItem} from '@core-adapter/_lib/model/header.interface';
import {
	IAdminUserData,
	IJobseekerUserData
} from '@/app/[locale]/(users)/_lib/models/user-data.interface';
import {IconChevronUp, IconChevronDown} from '@tabler/icons-react';

const HeaderUserMenu = (): ReactNode => {
	const {user, loading} = useCurrentUser();
	const {full_name, profile_picture, delegatee} = (user ||
		{}) as IAdminUserData & IJobseekerUserData;
	const {userMenuItems, userType} = useHeaderUserMenu({user});
	const {
		expandedKey,
		handleMenuItemClick,
		getArrowDirection,
		resetExpandedKey
	} = useHeaderLgMenu();
	const name = delegatee?.full_name || full_name;

	const menuItemProps = {
		p: 'md',
		fz: 'md',
		fw: '500'
	};

	// Extract menu item components for better performance
	const RegularMenuItem = React.memo(
		({
			item,
			isDivider,
			onClick,
			rightSection
		}: {
			item: Partial<IUserMenuItem>;
			isDivider: boolean;
			onClick?: () => void;
			rightSection?: React.ReactNode;
		}) => (
			<>
				<MenuItem
					{...menuItemProps}
					leftSection={item.icon}
					onClick={onClick ?? item.onClick}
					rightSection={rightSection}
					style={
						onClick
							? {cursor: 'pointer', userSelect: 'none'}
							: undefined
					}
					closeMenuOnClick={!onClick ? undefined : false}
				>
					<Text ps="sm">{item.label}</Text>
				</MenuItem>
				{isDivider && <MenuDivider m="0" />}
			</>
		)
	);
	RegularMenuItem.displayName = 'RegularMenuItem';

	return (
		<Menu width="target" offset={20} onClose={resetExpandedKey}>
			<MenuTarget>
				<Group gap="md" className="cursor-pointer">
					<HeaderUserInfo
						userName={name || ''}
						userType={userType}
						isLoading={loading}
					/>
					<HeaderUserMenuAvatar
						companyLogo={profile_picture}
						apiLoading={loading}
					/>
				</Group>
			</MenuTarget>
			<MenuDropdown p="0" miw={230}>
				{userMenuItems.map((item, index) => {
					if (!item.show) return null;
					const hasSubItems =
						Array.isArray(item.subItems) &&
						item.subItems.length > 0;
					const isLast = index >= userMenuItems.length - 1;
					const arrowDirection = getArrowDirection(
						item.key,
						hasSubItems
					);

					return (
						<React.Fragment key={item.key}>
							<RegularMenuItem
								item={item}
								isDivider={hasSubItems ? false : !isLast}
								onClick={
									hasSubItems
										? () => handleMenuItemClick(item.key)
										: item.onClick
								}
								rightSection={
									hasSubItems ? (
										arrowDirection === 'up' ? (
											<IconChevronUp size="18px" />
										) : (
											<IconChevronDown size="18px" />
										)
									) : undefined
								}
							/>
							{hasSubItems &&
								expandedKey === item.key &&
								(item.subItems ?? []).map(
									(subItem, subItemIndex) => (
										<Box key={subItem.key}>
											<RegularMenuItem
												item={subItem}
												isDivider={
													subItemIndex <
													(item.subItems?.length ??
														0) -
														1
														? false
														: !isLast
												}
											/>
										</Box>
									)
								)}
							{!hasSubItems && !isLast && <MenuDivider m="0" />}
						</React.Fragment>
					);
				})}
			</MenuDropdown>
		</Menu>
	);
};

export default HeaderUserMenu;
