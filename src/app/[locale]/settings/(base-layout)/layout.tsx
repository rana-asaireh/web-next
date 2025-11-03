'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {getSettingsSideMenuLinks} from '@settings/_lib/constants/sub-menu-items';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import KbProtectedBaseLayout from '@theme/_lib/components/kb-main-layout/kb-protected-base-layout';

const SettingsBaseLayout: React.FC<{children: React.ReactNode}> = ({
	children
}) => {
	const t = useTranslations('side_navigation');
	const {userFullData: user} = useCurrentUserContext();

	const {settings: websiteSettings} = useWebsiteSettings();
	const settingsSideMenuLinks = getSettingsSideMenuLinks({
		t,
		user,
		websiteSettings
	});

	return (
		<KbProtectedBaseLayout subItems={settingsSideMenuLinks}>
			{children}
		</KbProtectedBaseLayout>
	);
};

export default SettingsBaseLayout;
