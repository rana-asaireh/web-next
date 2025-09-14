'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {getAdminJobsSideMenuLinks} from './_lib/constants/sub-menu-items';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import {useWebsiteSettings} from '../settings/_lib/hooks/use-website-settings';
import KbProtectedMainLayout from '@theme/_lib/components/kb-main-layout/kb-protected-main-layout';

const AdminJobsLayout: React.FC<{children: React.ReactNode}> = ({children}) => {
	const t = useTranslations('side_navigation');
	const {settings, isLoadingSettings} = useWebsiteSettings();
	const {permissions, userLightData} = useCurrentUserContext();
	const userData = {
		...userLightData,
		permissions
	} as IUserFullData;
	const jobsSideMenuLinks = getAdminJobsSideMenuLinks({
		t,
		user: userData,
		websiteSettings: settings
	});

	return (
		<KbProtectedMainLayout
			isLoadingSideNav={isLoadingSettings}
			subItems={jobsSideMenuLinks}
		>
			{children}
		</KbProtectedMainLayout>
	);
};

export default AdminJobsLayout;
