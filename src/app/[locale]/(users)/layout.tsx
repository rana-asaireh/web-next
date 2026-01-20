'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {getSettingsSideMenuLinks} from '@settings/_lib/constants/sub-menu-items';
import KbProtectedMainLayout from '@theme/_lib/components/kb-main-layout/kb-protected-main-layout';

const MainLayout: React.FC<{children: React.ReactNode}> = ({children}) => {
	const t = useTranslations('side_navigation');
	const {userFullData: user} = useCurrentUserContext();

	const {settings: websiteSettings} = useWebsiteSettings();
	const settingsSideMenuLinks = getSettingsSideMenuLinks({
		t,
		user,
		websiteSettings
	});

	return <KbProtectedMainLayout subItems={settingsSideMenuLinks}>{children}</KbProtectedMainLayout>;
};

export default MainLayout;
