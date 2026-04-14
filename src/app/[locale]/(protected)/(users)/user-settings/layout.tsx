'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {UserSettingsTabs} from '@users/_lib/components/user-settings/user-settings-tabs';
import {Box, Title, Divider, Paper} from '@mantine/core';
import {MAIN_SIDE_NAV_DEFAULT_HEIGHT} from '@theme/_lib/constants/theme.constant';

const Layout: React.FC<{children: React.ReactNode}> = ({children}) => {
	const tUserSettings = useTranslations('user_settings');

	return (
		<Paper mih={MAIN_SIDE_NAV_DEFAULT_HEIGHT}>
			<Title order={2} fz="md" fw="bolder" p="md">
				{tUserSettings('user_settings')}
			</Title>
			<Divider />
			<UserSettingsTabs />
			<Box p="md">{children}</Box>
		</Paper>
	);
};

export default Layout;
