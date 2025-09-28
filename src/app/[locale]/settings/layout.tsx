'use client';

import React from 'react';
import {Container} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {getSettingsSideMenuLinks} from '@settings/_lib/constants/sub-menu-items';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {useHideSubSidebar} from '@settings/_lib/hooks/use-hide-sub-sidebar';
import KbProtectedMainLayout from '@theme/_lib/components/kb-main-layout/kb-protected-main-layout';

const RootLayout: React.FC<{children: React.ReactNode}> = ({children}) => {
	const t = useTranslations('side_navigation');
	const {userFullData: user} = useCurrentUserContext();

	const {settings: websiteSettings} = useWebsiteSettings();
	const settingsSideMenuLinks = getSettingsSideMenuLinks({
		t,
		user,
		websiteSettings
	});

	const shouldHideSubSidebar = useHideSubSidebar();

	return (
		<KbProtectedMainLayout
			subItems={shouldHideSubSidebar ? [] : settingsSideMenuLinks}
		>
			<Container fluid px="xs">
				{children}
			</Container>
		</KbProtectedMainLayout>
	);
};

export default RootLayout;
