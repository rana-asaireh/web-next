'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import KbSubMenuLayout from '@theme/_lib/components/kb-main-layout/kb-sub-menu-layout';
import {getSubMenuLinksByRoute} from '@theme/_lib/components/kb-main-layout/utils/get-sub-menu-items';
import {usePathname} from 'next/navigation';

const JobSeekerMainLayout: React.FC<{children: React.ReactNode}> = ({children}) => {
	const t = useTranslations('side_navigation');
	const {userFullData: user} = useCurrentUserContext();
	const {settings} = useWebsiteSettings();
	const pathname = usePathname();
	const jobSeekerCoursesSideMenuLinks = getSubMenuLinksByRoute({
		t,
		user: user!,
		websiteSettings: settings,
		pathname
	});

	return <KbSubMenuLayout subItems={jobSeekerCoursesSideMenuLinks}>{children}</KbSubMenuLayout>;
};

export default JobSeekerMainLayout;
