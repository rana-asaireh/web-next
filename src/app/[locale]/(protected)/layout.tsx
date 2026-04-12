'use client';

import React, {useMemo} from 'react';
import KbProtectedMainLayout from '@theme/_lib/components/kb-main-layout/kb-protected-main-layout';
import {useTranslations} from 'next-intl';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {usePathname} from 'next/navigation';
import {getRouteConfig} from '@locale/(protected)/_utils/route-config';

const ProtectedLayout: React.FC<{children: React.ReactNode}> = ({children}) => {
	const t = useTranslations('side_navigation');
	const pathname = usePathname();
	const {userFullData: user} = useCurrentUserContext();
	const {settings: websiteSettings} = useWebsiteSettings();

	const {subItems} = useMemo(() => {
		return getRouteConfig({t, user: user!, websiteSettings: websiteSettings!, pathname});
	}, [pathname, t, user, websiteSettings]);

	return <KbProtectedMainLayout subItems={subItems}>{children}</KbProtectedMainLayout>;
};

export default ProtectedLayout;
