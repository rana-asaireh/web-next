'use client';

import React from 'react';
import KbProtectedMainLayout from '@theme/_lib/components/kb-main-layout/kb-protected-main-layout';
import {useTranslations} from 'next-intl';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {getSettingsSideMenuLinks} from '@settings/_lib/constants/sub-menu-items';

const Layout: React.FC<{children: React.ReactNode}> = ({children}) => {
	const t = useTranslations('side_navigation');
	const {userFullData: user} = useCurrentUserContext();
	const {settings: websiteSettings} = useWebsiteSettings();
	const subItems = getSettingsSideMenuLinks({t, user, websiteSettings});

	return <KbProtectedMainLayout subItems={subItems}>{children}</KbProtectedMainLayout>;
};

export default Layout;
