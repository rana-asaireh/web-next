'use client';

import React, {ReactNode} from 'react';
import {Divider, Group, Text, NavLink, Box} from '@mantine/core';
import {useDisclosure} from '@mantine/hooks';
import {KbDrawer} from '@bloovo/web-core/ui';
import {useCurrentUser} from '@providers/current-user-provider';
import HeaderUserMenuAvatar from './header-user-menu-avatar';
import {useHeaderUserMenu} from './hooks/use-header-user-menu';
import HeaderUserMenuMobileHeaderDrawer from './header-user-menu-mobile-header-drawer';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {HeaderLanguageSelector} from '../header-language-selector';

const HeaderUserMenuMobileDrawer = (): ReactNode => {
	const [opened, {open, close}] = useDisclosure(false);
	const {user, loading} = useCurrentUser();
	const {profile_picture} = user || {};
	const {userMenuItems, userType} = useHeaderUserMenu({user});

	const handleDrawerAction = ({action}: {action?: () => void}): void => {
		if (action) {
			action();
		}
		close();
	};

	return (
		<>
			<Group gap="sm" onClick={open} className="cursor-pointer">
				<HeaderUserMenuAvatar
					profilePicture={profile_picture}
					apiLoading={loading}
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
					userType={userType}
				/>
				<Box p="md">
					{userMenuItems.map((item) =>
						item?.show ? (
							<Box key={item.key}>
								<NavLink
									py="lg"
									key={item.key}
									leftSection={item.icon}
									label={<Text fw={500}>{item.label}</Text>}
									onClick={
										!item?.subItems?.length
											? () =>
												handleDrawerAction({
													action: item.onClick
												})
											: undefined
									}
									childrenOffset="lg"
								>
									{!!item?.subItems?.length &&
										item.subItems.map((subItem) => (
											<NavLink
												py="md"
												c={LAYOUT_COLORS.SUB_HEADING}
												key={subItem.key}
												label={subItem.label}
												onClick={() =>
													handleDrawerAction({
														action: subItem.onClick
													})
												}
											/>
										))}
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
