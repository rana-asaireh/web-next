'use client';

import React from 'react';
import {Container} from '@mantine/core';
import KbMainLayout from '@theme/_lib/components/kb-main-layout/kb-main-layout';
import {useTranslations} from 'next-intl';
import {
	IUserLightDataWithPermissions,
	IUserLoginData
} from '@users/_lib/models/user-data.interface';
import {getSettingsSideMenuLinks} from './_lib/constants/sub-menu-items';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import {useWebsiteSettings} from './_lib/hooks/use-website-settings';

const RootLayout: React.FC<{children: React.ReactNode}> = ({children}) => {
	const t = useTranslations('side_navigation');
	const {permissions, userFullData} = useCurrentUserContext();
	const userData = {
		...userFullData,
		permissions
	} as IUserLightDataWithPermissions;
	const {settings, isLoadingSettings} = useWebsiteSettings();
	const settingsSideMenuLinks = getSettingsSideMenuLinks({
		t,
		user: userData as IUserLoginData,
		websiteSettings: settings
	});

	return (
		<KbMainLayout
			subItems={settingsSideMenuLinks}
			isLoadingSideNav={isLoadingSettings}
		>
			<Container fluid px="xs">
				{children}
			</Container>
		</KbMainLayout>
	);
};

export default RootLayout;
