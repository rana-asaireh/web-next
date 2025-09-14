'use client';

import React from 'react';
import KbMainLayout from '@theme/_lib/components/kb-main-layout/kb-main-layout';
import {useTranslations} from 'next-intl';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import {getJobseekerJobsSideMenuLinks} from '@jobs/_lib/constants/sub-menu-items';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';

const JobseekerJobsLayout: React.FC<{children: React.ReactNode}> = ({
	children
}) => {
	const t = useTranslations('side_navigation');
	const {userFullData} = useCurrentUserContext();
	const {settings: websiteSettings} = useWebsiteSettings();
	const jobsSideMenuLinks = getJobseekerJobsSideMenuLinks({
		t,
		user: userFullData,
		websiteSettings
	});

	return <KbMainLayout subItems={jobsSideMenuLinks}>{children}</KbMainLayout>;
};

export default JobseekerJobsLayout;
