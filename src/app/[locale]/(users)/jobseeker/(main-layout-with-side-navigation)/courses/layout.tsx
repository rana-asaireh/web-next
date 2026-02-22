'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {useCurrentUserContext} from '@providers/current-user-provider';
import KbProtectedMainLayout from '@theme/_lib/components/kb-main-layout/kb-protected-main-layout';
import {getJobseekerCoursesSideMenuLinks} from '@users/jobseeker/_lib/constants/sub-menu-items';

const JobSeekerMainLayout: React.FC<{children: React.ReactNode}> = ({children}) => {
	const t = useTranslations('side_navigation');
	const {userFullData: user} = useCurrentUserContext();
	const jobSeekerCoursesSideMenuLinks = getJobseekerCoursesSideMenuLinks({
		t,
		user: user!
	});

	return <KbProtectedMainLayout subItems={jobSeekerCoursesSideMenuLinks}>{children}</KbProtectedMainLayout>;
};

export default JobSeekerMainLayout;
