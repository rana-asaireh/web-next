'use client';

import React from 'react';
import KbMainLayout from '@theme/_lib/components/kb-main-layout/kb-main-layout';
import {useTranslations} from 'next-intl';
import {
	IUserLightDataWithPermissions,
	IUserLoginData
} from '@users/_lib/models/user-data.interface';
import {getAdminJobsSideMenuLinks} from './_lib/constants/sub-menu-items';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import {useWebsiteSettings} from '../settings/_lib/hooks/use-website-settings';

const AdminJobsLayout: React.FC<{children: React.ReactNode}> = ({children}) => {
	const t = useTranslations('side_navigation');
	const {settings, isLoadingSettings} = useWebsiteSettings();
	const {permissions, userLightData} = useCurrentUserContext();
	const userData = {
		...userLightData,
		permissions
	} as IUserLightDataWithPermissions;
	const jobsSideMenuLinks = getAdminJobsSideMenuLinks({
		t,
		user: userData as IUserLoginData,
		websiteSettings: settings
	});

	return (
		<KbMainLayout
			isLoadingSideNav={isLoadingSettings}
			subItems={jobsSideMenuLinks}
		>
			{children}
		</KbMainLayout>
	);
};

export default AdminJobsLayout;
