'use client';

import {ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import KbTabs from '@core-adapter/_lib/components/kb-tabs/kb-tabs';
import {usePathname} from 'next/navigation';
import {getAccountSettingsVisibleTabs} from '@users/_lib/utils/account-settings/get-account-settings-tab';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';

export const AccountSettingsTabs = (): ReactNode => {
	const t = useTranslations();
	const pathname = usePathname();
	const {userFullData} = useCurrentUserContext();
	const {settings: websiteSettings} = useWebsiteSettings();
	const visibleTabs = getAccountSettingsVisibleTabs(t, userFullData, websiteSettings);

	return (
		<KbTabs
			tabs={visibleTabs}
			pathname={pathname}
			tabsWrapperSchema={{fw: 'normal', bgType: 'light'}}
			tabSchema={{px: 'md', py: 'lg', fz: 'sm'}}
		/>
	);
};

export default AccountSettingsTabs;
