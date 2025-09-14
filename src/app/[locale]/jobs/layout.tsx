'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {getAdminJobsSideMenuLinks} from './_lib/constants/sub-menu-items';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import {useWebsiteSettings} from '../settings/_lib/hooks/use-website-settings';
import KbProtectedMainLayout from '@theme/_lib/components/kb-main-layout/kb-protected-main-layout';

const AdminJobsLayout: React.FC<{children: React.ReactNode}> = ({children}) => {
	const t = useTranslations('side_navigation');
	const {settings: websiteSettings} = useWebsiteSettings();
	const {userFullData: user} = useCurrentUserContext();
	const jobsSideMenuLinks = getAdminJobsSideMenuLinks({
		t,
		user,
		websiteSettings
	});

	return (
		<KbProtectedMainLayout subItems={jobsSideMenuLinks}>
			{children}
		</KbProtectedMainLayout>
	);
};

export default AdminJobsLayout;
