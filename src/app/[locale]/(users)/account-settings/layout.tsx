'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {getSettingsSideMenuLinks} from '@settings/_lib/constants/sub-menu-items';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import KbProtectedBaseLayout from '@theme/_lib/components/kb-main-layout/kb-protected-base-layout';
import {AccountSettingsTabs} from '@users/_lib/components/account-settings/account-settings-tabs';
import {Stack, Box, Title, Divider, Paper} from '@mantine/core';

const SettingsBaseLayout: React.FC<{children: React.ReactNode}> = ({children}) => {
	const tSideNav = useTranslations('side_navigation');
	const tUserSettings = useTranslations('user_settings');
	const {userFullData: user} = useCurrentUserContext();
	const {settings: websiteSettings} = useWebsiteSettings();
	const settingsSideMenuLinks = getSettingsSideMenuLinks({
		t: tSideNav,
		user,
		websiteSettings
	});

	return (
		<KbProtectedBaseLayout subItems={settingsSideMenuLinks}>
			<Box style={{flex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh'}}>
				<Paper
					withBorder
					radius="md"
					p={0}
					bg="white"
					style={{flex: 1, display: 'flex', flexDirection: 'column'}}
				>
					<Stack gap="sm" style={{flex: 1}}>
						<Stack px="md" pt="md">
							<Title order={2} fz="md" fw="bolder" mb="xs">
								{tUserSettings('user_settings')}
							</Title>
						</Stack>
						<Divider my="xs" />
						<Stack px="md" pb="md" gap="md" style={{flex: 1}}>
							<AccountSettingsTabs />
							{children}
						</Stack>
					</Stack>
				</Paper>
			</Box>
		</KbProtectedBaseLayout>
	);
};

export default SettingsBaseLayout;
