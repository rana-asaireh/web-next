'use client';

import {ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import KbTabs from '@core-adapter/_lib/components/kb-tabs/kb-tabs';
import {usePathname, useRouter} from 'next/navigation';
import {getAccountSettingsTabs} from '@users/_lib/utils/account-settings/get-account-settings-tab';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {IKbTab} from '@bloovo/web-core/ui';

export const AccountSettingsTabs = (): ReactNode => {
	const t = useTranslations();
	const router = useRouter();
	const pathname = usePathname();
	const {userFullData} = useCurrentUserContext();
	const {settings: websiteSettings} = useWebsiteSettings();
	const allTabs = getAccountSettingsTabs(t, userFullData, websiteSettings);
	const visibleTabs: IKbTab[] = allTabs
		.filter((tab) => tab.showCondition)
		.map(({value, label, path}) => ({
			value,
			label,
			path
		}));
	const onTabChange = (value: string) => {
		const selectedTab = visibleTabs.find((tab) => tab.value === value);
		if (!selectedTab?.path) return;
		router.push(selectedTab.path);
	};

	return (
		<KbTabs
			tabs={visibleTabs}
			pathname={pathname}
			onTabChange={onTabChange}
			tabsWrapperSchema={{fw: 'normal', bgType: 'light'}}
			tabSchema={{px: 'md', py: 'lg'}}
		/>
	);
};

export default AccountSettingsTabs;
