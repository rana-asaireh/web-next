'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import KbSubMenuLayout from '@theme/_lib/components/kb-main-layout/kb-sub-menu-layout';
import {getSubMenuLinksByRoute} from '@theme/_lib/components/kb-main-layout/utils/get-sub-menu-items';
import {usePathname} from 'next/dist/client/components/navigation';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';

const Layout: React.FC<{children: React.ReactNode}> = ({children}) => {
	const t = useTranslations('side_navigation');
	const {userFullData: user} = useCurrentUserContext();
	const {settings: websiteSettings} = useWebsiteSettings();
	const pathname = usePathname();
	const subItems = getSubMenuLinksByRoute({t, user: user!, websiteSettings, pathname});

	return <KbSubMenuLayout subItems={subItems}>{children}</KbSubMenuLayout>;
};

export default Layout;
