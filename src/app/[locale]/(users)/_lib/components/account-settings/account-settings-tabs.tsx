'use client';

import {ReactNode} from 'react';
import {useTranslations, useLocale} from 'next-intl';
import KbTabs from '@core-adapter/_lib/components/kb-tabs/kb-tabs';
import {usePathname, useRouter} from 'next/navigation';
import {Flex} from '@mantine/core';
import {getAccountSettingsTabs} from '@users/_lib/utils/get-account-settings-tab';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {IKbTab} from '@bloovo/web-core/ui';

export const AccountSettingsTabs = (): ReactNode => {
	const t = useTranslations();
	const locale = useLocale();
	const router = useRouter();
	const pathname = usePathname();
	const {userFullData} = useCurrentUserContext();
	const {settings: websiteSettings} = useWebsiteSettings();

	// Both userFullData and websiteSettings are optional
	// Some tabs only need userFullData, some only need websiteSettings, some need both
	// getAccountSettingsTabs handles undefined values for both parameters
	// Get all tabs with their showCondition values
	// Both userFullData and websiteSettings can be undefined - getAccountSettingsTabs handles this internally
	const allTabs = getAccountSettingsTabs(t, userFullData, websiteSettings, locale);

	// Filter tabs based on showCondition and map to IKbTab format
	const visibleTabs: IKbTab[] = allTabs
		.filter((tab) => tab.showCondition)
		.map((tab) => ({
			value: tab.value,
			label: tab.label,
			path: tab.path
		}));

	// Handle tab change - use Next.js router for all routes
	const onTabChange = (value: string) => {
		const selectedTab = allTabs.find((tab) => tab.value === value);
		if (!selectedTab) return;

		// Use router.push for all routes
		router.push(selectedTab.path);
	};

	if (visibleTabs.length === 0) {
		return null;
	}

	return (
		<Flex direction="column" gap="md">
			<KbTabs tabs={visibleTabs} pathname={pathname} onTabChange={onTabChange} />
		</Flex>
	);
};

export default AccountSettingsTabs;
