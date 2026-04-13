'use client';

import React from 'react';
import KbProtectedMainLayout from '@theme/_lib/components/kb-main-layout/kb-protected-main-layout';
import {useTranslations} from 'next-intl';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {getJobseekerCoursesSideMenuLinks} from '@users/_lib/utils/sub-menu-items';

const RootLayout: React.FC<{children: React.ReactNode}> = ({children}) => {
	const t = useTranslations('side_navigation');
	const {userFullData: user} = useCurrentUserContext();
	const {settings} = useWebsiteSettings();
	const subItems = getJobseekerCoursesSideMenuLinks({
		t,
		user: user!,
		websiteSettings: settings
	});

	return <KbProtectedMainLayout subItems={subItems}>{children}</KbProtectedMainLayout>;
};

export default RootLayout;
