'use client';

import {useTranslations} from 'next-intl';
import {usePathname} from 'next/navigation';
import {getThemeTabs} from '../utils/logo-and-theme-schema';
import {IUseThemeSettingsTabs} from '../models/theme';

export const useThemeSettingsTabs = (): IUseThemeSettingsTabs => {
	const t = useTranslations();
	const pathname = usePathname();
	const themeTabs = getThemeTabs({t});

	return {
		themeTabs,
		pathname
	};
};
