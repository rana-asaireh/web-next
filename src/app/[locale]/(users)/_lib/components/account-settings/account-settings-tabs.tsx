// 'use client';

// import {ReactNode, useCallback} from 'react';
// import {useTranslations, useLocale} from 'next-intl';
// import KbTabs from '@core-adapter/_lib/components/kb-tabs/kb-tabs';
// import {usePathname, useRouter} from 'next/navigation';
// import {Flex} from '@mantine/core';
// import {getAccountSettingsTabs} from '@users/_lib/utils/get-account-settings-tab';
// import {useCurrentUserContext} from '@/providers/current-user-provider';
// import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
// import {IKbTab} from '@bloovo/web-core/ui';

// export const AccountSettingsTabs = (): ReactNode => {
// 	const t = useTranslations();
// 	const locale = useLocale();
// 	const router = useRouter();
// 	const pathname = usePathname();
// 	const {userFullData} = useCurrentUserContext();
// 	const {settings: websiteSettings} = useWebsiteSettings();

// 	const allTabs = getAccountSettingsTabs(t, userFullData, websiteSettings, locale);

// 	const visibleTabs: IKbTab[] = allTabs
// 		.filter((tab) => tab.showCondition)
// 		.map((tab) => ({
// 			value: tab.value,
// 			label: tab.label,
// 			path: tab.path
// 		}));

// 	const onTabChange = useCallback(
// 		(value: string) => {
// 			const selectedTab = allTabs.find((tab) => tab.value === value);
// 			if (!selectedTab) return;
// 			router.push(selectedTab.path);
// 		},
// 		[allTabs, router]
// 	);

// 	if (visibleTabs.length === 0) {
// 		return null;
// 	}

// 	return (
// 		<Flex direction="column" gap="md">
// 			<KbTabs tabs={visibleTabs} pathname={pathname} onTabChange={onTabChange} />
// 		</Flex>
// 	);
// };

// export default AccountSettingsTabs;
'use client';

import {ReactNode, useCallback, useMemo, useRef} from 'react';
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

	const allTabs = useMemo(
		() => getAccountSettingsTabs(t, userFullData, websiteSettings, locale),
		[t, userFullData, websiteSettings, locale]
	);

	// Stabilize visibleTabs array reference to prevent circular dependency in useKbTabs hook
	// Only create new array when tab values/paths actually change, not just when allTabs reference changes
	const prevTabsRef = useRef<IKbTab[]>([]);
	const visibleTabsKey = useMemo(
		() =>
			allTabs
				.filter((tab) => tab.showCondition)
				.map((tab) => `${tab.value}:${tab.path}`)
				.join('|'),
		[allTabs]
	);

	const visibleTabs: IKbTab[] = useMemo(() => {
		const newTabs = allTabs
			.filter((tab) => tab.showCondition)
			.map((tab) => ({
				value: tab.value,
				label: tab.label,
				path: tab.path
			}));

		// Compare with previous tabs - if content is the same, return previous array reference
		const prevKey = prevTabsRef.current.map((tab) => `${tab.value}:${tab.path}`).join('|');

		if (visibleTabsKey === prevKey && prevTabsRef.current.length > 0) {
			// Content hasn't changed, return previous array to maintain reference stability
			return prevTabsRef.current;
		}

		// Content changed, update ref and return new array
		prevTabsRef.current = newTabs;

		return newTabs;
	}, [visibleTabsKey, allTabs]);

	const activeTab = useMemo(() => {
		const changePasswordTab = allTabs.find((tab) => tab.value === 'change-password');

		if (changePasswordTab && pathname === changePasswordTab.path) {
			return changePasswordTab.value;
		}

		return undefined;
	}, [allTabs, pathname]);

	const onTabChange = useCallback(
		(value: string) => {
			const selectedTab = allTabs.find((tab) => tab.value === value);
			if (!selectedTab) return;

			router.push(selectedTab.path);
		},
		[allTabs, router]
	);

	if (visibleTabs.length === 0) {
		return null;
	}

	return (
		<Flex direction="column" gap="md">
			<KbTabs tabs={visibleTabs} activeTab={activeTab} onTabChange={onTabChange} />
		</Flex>
	);
};

export default AccountSettingsTabs;
