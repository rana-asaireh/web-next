import React, {ReactNode} from 'react';
import {Badge, Box, Flex, Group} from '@mantine/core';
import NotificationsMenu from '@notifications/_lib/notifications-menu/notifications-menu';
import {HeaderLanguageSelector} from './header-language-selector';
import HeaderHelpMessages from './header-help-message';
import {useTranslations} from 'next-intl';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import {useCurrentUserContext} from '@providers/current-user-provider';
import HeaderUserMenu from '@users/_lib/components/user-main-header/header-user-menu';
import HeaderUserMenuMobileDrawer from '@users/_lib/components/user-main-header/header-user-menu-mobile-drawer';

const HeaderAuthorizedActionsBar = (): ReactNode => {
	const {userFullData} = useCurrentUserContext();
	const {delegatee, full_name} = (userFullData || {}) as IAdminUserData;
	const t = useTranslations('navbar');

	return (
		<Flex align="center" gap="md" h="100%">
			<Flex align="baseline" gap="xl">
				{!!delegatee && (
					<Badge
						style={{textTransform: 'none'}}
						fw="normal"
						variant="light"
						bd="1px solid warning.1"
						fz="sm"
						color="warning"
						bg="warning.0"
						size="xl"
						radius="sm"
						p="md"
					>
						{t('acting_on_behalf_of', {fullName: full_name})}
					</Badge>
				)}
				<Box visibleFrom="md" pe="md">
					<HeaderLanguageSelector />
				</Box>
			</Flex>
			<Group gap="sm">
				<NotificationsMenu />
				<HeaderHelpMessages />
			</Group>
			<Box visibleFrom="md">
				<HeaderUserMenu />
			</Box>
			<Box hiddenFrom="md">
				<HeaderUserMenuMobileDrawer />
			</Box>
		</Flex>
	);
};

export default HeaderAuthorizedActionsBar;
