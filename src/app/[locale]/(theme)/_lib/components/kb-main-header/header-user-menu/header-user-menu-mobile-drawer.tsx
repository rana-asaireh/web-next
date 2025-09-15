'use client';

import React, {ReactNode} from 'react';
import {Divider, Group, Text, NavLink, Box} from '@mantine/core';
import {useDisclosure} from '@mantine/hooks';
import {KbDrawer} from '@bloovo/web-core/ui';
import {useCurrentUserContext} from '@providers/current-user-provider';
import HeaderUserMenuAvatar from './header-user-menu-avatar';
import {useHeaderUserMenu} from './hooks/use-header-user-menu';
import HeaderUserMenuMobileHeaderDrawer from './header-user-menu-mobile-header-drawer';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {HeaderLanguageSelector} from '../header-language-selector';

const HeaderUserMenuMobileDrawer = (): ReactNode => {
	const [opened, {open, close}] = useDisclosure(false);
	const {userLightData, userFullData, loading} = useCurrentUserContext();
	const {profile_picture} = userLightData || {};
	const {userMenuItems, userRoles} = useHeaderUserMenu({user: userFullData});

	const handleClickDrawerItemAction = ({
		action
	}: {
		action?: () => void;
	}): void => {
		if (action) {
			action();
		}
		close();
	};

	const getUserItemsSubMenuItems = ({
		subItems
	}: {
		subItems?: {key: string; label: string; onClick?: () => void}[];
	}) => {
		if (!subItems?.length) return null;

		return subItems.map(({key, label, onClick}) => (
			<NavLink
				py="md"
				c={LAYOUT_COLORS.SUB_HEADING}
				key={key}
				label={label}
				onClick={() =>
					handleClickDrawerItemAction({
						action: onClick
					})
				}
			/>
		));
	};

	return (
		<>
			<Group gap="sm" onClick={open} className="cursor-pointer">
				<HeaderUserMenuAvatar
					profilePicture={profile_picture}
					isApiLoading={loading}
					withArrow={false}
				/>
			</Group>
			<KbDrawer
				onClose={close}
				withHeader={false}
				opened={opened}
				size="sm"
			>
				<HeaderUserMenuMobileHeaderDrawer
					close={close}
					userRoles={userRoles}
				/>
				<Box p="md">
					{userMenuItems.map(
						({show, key, icon, label, subItems, onClick}) =>
							show ? (
								<Box key={key}>
									<NavLink
										py="lg"
										key={key}
										leftSection={icon}
										label={<Text fw={500}>{label}</Text>}
										onClick={
											!subItems?.length
												? () =>
													handleClickDrawerItemAction(
														{
															action: onClick
														}
													)
												: undefined
										}
										childrenOffset="lg"
									>
										{getUserItemsSubMenuItems({subItems})}
									</NavLink>
									<Divider />
								</Box>
							) : null
					)}
					<Box mt="lg">
						<HeaderLanguageSelector />
					</Box>
				</Box>
			</KbDrawer>
		</>
	);
};

export default HeaderUserMenuMobileDrawer;
