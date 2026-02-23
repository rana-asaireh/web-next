'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import KbProtectedBaseLayout from '@theme/_lib/components/kb-main-layout/kb-protected-base-layout';
import {AccountSettingsTabs} from '@users/_lib/components/account-settings/account-settings-tabs';
import {Stack, Box, Title, Divider, Paper} from '@mantine/core';
import {MAIN_SIDE_NAV_DEFAULT_HEIGHT} from '@theme/_lib/constants/theme.constant';

const SettingsBaseLayout: React.FC<{children: React.ReactNode}> = ({children}) => {
	const tUserSettings = useTranslations('user_settings');

	return (
		<KbProtectedBaseLayout>
			<Paper mih={MAIN_SIDE_NAV_DEFAULT_HEIGHT}>
				<Stack gap={0} style={{flex: 1}}>
					<Stack>
						<Title order={2} fz="md" fw="bolder" p="md">
							{tUserSettings('user_settings')}
						</Title>
					</Stack>
					<Divider />
					<AccountSettingsTabs />
					<Box p="md">{children}</Box>
				</Stack>
			</Paper>
		</KbProtectedBaseLayout>
	);
};

export default SettingsBaseLayout;
