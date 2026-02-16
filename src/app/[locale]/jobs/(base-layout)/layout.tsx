'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {getAdminJobsSideMenuLinks} from '@jobs/_lib/constants/sub-menu-items';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import KbProtectedBaseLayout from '@theme/_lib/components/kb-main-layout/kb-protected-base-layout';

const JobsBaseLayout: React.FC<{children: React.ReactNode}> = ({children}) => {
	const t = useTranslations('side_navigation');
	const {userFullData: user} = useCurrentUserContext();

	const {settings: websiteSettings} = useWebsiteSettings();
	const jobsSideMenuLinks = getAdminJobsSideMenuLinks({
		t,
		user,
		websiteSettings
	});

	return <KbProtectedBaseLayout subItems={jobsSideMenuLinks}>{children}</KbProtectedBaseLayout>;
};

export default JobsBaseLayout;
