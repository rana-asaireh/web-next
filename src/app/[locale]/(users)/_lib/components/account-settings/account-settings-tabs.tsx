'use client';

import {ReactNode, useCallback, useRef} from 'react';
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
	const withLocale = (p: string) => (p.startsWith('/') && !p.startsWith(`/${locale}/`) ? `/${locale}${p}` : p);

	// Compute tabs without useMemo, but keep the *visibleTabs array reference* stable
	// when its content doesn't actually change (prevents re-render loops inside KbTabs/useKbTabs).
	const prevTabsRef = useRef<IKbTab[]>([]);
	const prevKeyRef = useRef<string>('');

	const allTabs = getAccountSettingsTabs(t, userFullData, websiteSettings, locale);

	const visibleTabs: IKbTab[] = (() => {
		const nextTabs = allTabs
			.filter((tab) => tab.showCondition)
			.map((tab) => ({
				value: tab.value,
				label: tab.label,
				path: tab.path
			}));

		const nextKey = nextTabs.map((tab) => `${tab.value}:${tab.path}`).join('|');
		if (nextKey === prevKeyRef.current && prevTabsRef.current.length > 0) {
			return prevTabsRef.current;
		}

		prevKeyRef.current = nextKey;
		prevTabsRef.current = nextTabs;

		return nextTabs;
	})();

	const onTabChange = useCallback(
		(value: string) => {
			const selectedTab = visibleTabs.find((tab) => tab.value === value);
			if (!selectedTab?.path) return;
			router.push(withLocale(selectedTab.path));
		},
		[router, visibleTabs, locale, withLocale]
	);

	if (visibleTabs.length === 0) return null;

	return (
		<Flex direction="column" gap="md">
			<KbTabs tabs={visibleTabs} pathname={pathname} onTabChange={onTabChange} />
		</Flex>
	);
};

export default AccountSettingsTabs;
