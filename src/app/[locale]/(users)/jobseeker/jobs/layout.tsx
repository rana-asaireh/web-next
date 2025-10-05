'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import {getJobseekerJobsSideMenuLinks} from '@jobs/_lib/constants/sub-menu-items';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import KbProtectedMainLayout from '@theme/_lib/components/kb-main-layout/kb-protected-main-layout';

const JobseekerJobsLayout: React.FC<{children: React.ReactNode}> = ({
	children
}) => {
	const t = useTranslations('side_navigation');
	const {userFullData: user} = useCurrentUserContext();
	const {settings: websiteSettings} = useWebsiteSettings();
	const jobsSideMenuLinks = getJobseekerJobsSideMenuLinks({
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

export default JobseekerJobsLayout;
