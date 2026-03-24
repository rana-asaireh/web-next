'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {useCurrentUserContext} from '@providers/current-user-provider';
import KbProtectedMainLayout from '@theme/_lib/components/kb-main-layout/kb-protected-main-layout';
import {getJobseekerCoursesSideMenuLinks} from '@users/_lib/utils/sub-menu-items';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';

const JobSeekerMainLayout: React.FC<{children: React.ReactNode}> = ({children}) => {
	const t = useTranslations('side_navigation');
	const {userFullData: user} = useCurrentUserContext();
	const {settings} = useWebsiteSettings();
	const jobSeekerCoursesSideMenuLinks = getJobseekerCoursesSideMenuLinks({
		t,
		user: user!,
		websiteSettings: settings
	});

	return <KbProtectedMainLayout subItems={jobSeekerCoursesSideMenuLinks}>{children}</KbProtectedMainLayout>;
};

export default JobSeekerMainLayout;
