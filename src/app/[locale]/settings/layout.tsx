'use client';

import React from 'react';
import {Container} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {getSettingsSideMenuLinks} from '@settings/_lib/constants/sub-menu-items';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import KbProtectedMainLayout from '@theme/_lib/components/kb-main-layout/kb-protected-main-layout';

const RootLayout: React.FC<{children: React.ReactNode}> = ({children}) => {
	const t = useTranslations('side_navigation');
	const {permissions, userFullData} = useCurrentUserContext();
	const userData = {
		...userFullData,
		permissions
	} as IUserFullData;
	const {settings, isLoadingSettings} = useWebsiteSettings();
	const settingsSideMenuLinks = getSettingsSideMenuLinks({
		t,
		user: userData,
		websiteSettings: settings
	});

	return (
		<KbProtectedMainLayout
			subItems={settingsSideMenuLinks}
			isLoadingSideNav={isLoadingSettings}
		>
			<Container fluid px="xs">
				{children}
			</Container>
		</KbProtectedMainLayout>
	);
};

export default RootLayout;
