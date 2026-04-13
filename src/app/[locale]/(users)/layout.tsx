'use client';

import React from 'react';
import KbProtectedMainLayout from '@theme/_lib/components/kb-main-layout/kb-protected-main-layout';
import {useTranslations} from 'next-intl';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {usePathname} from 'next/navigation';
import {getSubMenuLinksByRoute} from '@theme/_lib/components/kb-main-layout/utils/get-sub-menu-items';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';

const RootLayout: React.FC<{children: React.ReactNode}> = ({children}) => {
	const t = useTranslations('side_navigation');
	const {userFullData: user} = useCurrentUserContext();
	const {settings} = useWebsiteSettings();
	const pathname = usePathname();
	const subItems = getSubMenuLinksByRoute({pathname, t, user: user!, websiteSettings: settings});

	return <KbProtectedMainLayout subItems={subItems}>{children}</KbProtectedMainLayout>;
};

export default RootLayout;
