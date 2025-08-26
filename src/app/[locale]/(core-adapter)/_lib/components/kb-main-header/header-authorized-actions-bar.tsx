import React, {ReactNode} from 'react';
import {Badge, Box, Group} from '@mantine/core';
import HeaderUserMenu from './header-user-menu/header-user-menu';
import HeaderUserMenuMobileDrawer from '@core-adapter/_lib/components/kb-main-header/header-user-menu/header-user-menu-mobile-drawer';
import NotificationsMenu from '@notifications/_lib/notifications-menu/notifications-menu';
import {HeaderLanguageSelector} from './header-language-selector';
import HeaderHelpMessages from './header-help-message';
import {useCurrentUser} from '@/providers/current-user-provider';
import {useTranslations} from 'next-intl';
import {IAdminUserData} from '@/app/[locale]/(users)/_lib/models/user-data.interface';

const HeaderAuthorizedActionsBar = (): ReactNode => {
	const {user} = useCurrentUser();
	const {delegatee, full_name} = (user || {}) as IAdminUserData;

	const t = useTranslations('navbar');

	return (
		<Group gap="xs">
			{!!delegatee && (
				<Badge
					style={{textTransform: 'none'}}
					fw="normal"
					variant="light"
					c="orange.6"
					bg="orange.0"
					size="xl"
					radius="sm"
				>
					{t('acting_on_behalf_of', {fullName: full_name})}
				</Badge>
			)}
			<Box visibleFrom="md" pe="md">
				<HeaderLanguageSelector />
			</Box>
			<NotificationsMenu />
			<HeaderHelpMessages />
			<Box ps="md" visibleFrom="md">
				<HeaderUserMenu />
			</Box>
			<Box hiddenFrom="md">
				<HeaderUserMenuMobileDrawer />
			</Box>
		</Group>
	);
};

export default HeaderAuthorizedActionsBar;
