'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {getJobseekerCoursesSideMenuLinks} from '@users/_lib/utils/sub-menu-items';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import KbSubMenuLayout from '@theme/_lib/components/kb-main-layout/kb-sub-menu-layout';

const JobSeekerMainLayout: React.FC<{children: React.ReactNode}> = ({children}) => {
	const t = useTranslations('side_navigation');
	const {userFullData: user} = useCurrentUserContext();
	const {settings} = useWebsiteSettings();
	const jobSeekerCoursesSideMenuLinks = getJobseekerCoursesSideMenuLinks({
		t,
		user: user!,
		websiteSettings: settings
	});

	return <KbSubMenuLayout subItems={jobSeekerCoursesSideMenuLinks}>{children}</KbSubMenuLayout>;
};

export default JobSeekerMainLayout;
