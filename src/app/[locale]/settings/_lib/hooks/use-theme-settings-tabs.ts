'use client';

import {useTranslations} from 'next-intl';
import {usePathname, useRouter} from 'next/navigation';
import {useMemo} from 'react';
import {getThemeTabs} from '../utils/logo-and-theme-schema';
import {IUseThemeSettingsTabs} from '../models/theme';

export const useThemeSettingsTabs = (): IUseThemeSettingsTabs => {
	const pathname = usePathname();
	const router = useRouter();
	const t = useTranslations();
	const themeTabs = getThemeTabs({t});

	const activeTab = useMemo(
		() =>
			themeTabs.find((tab) => pathname.includes(tab.value))?.value ||
			'logo-and-theme',
		[pathname, themeTabs]
	);

	const handleTabChange = ({value}: {value: string}) => {
		const tab = themeTabs.find((tab) => tab.value === value);
		if (tab) {
			router.push(tab.href);
		}
	};

	return {
		themeTabs,
		activeTab,
		handleTabChange
	};
};
