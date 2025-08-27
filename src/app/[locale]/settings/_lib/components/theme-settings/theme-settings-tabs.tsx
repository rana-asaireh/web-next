'use client';

import KbTabs from '@/app/[locale]/(core-adapter)/_lib/components/kb-tabs/kb-tabs';
import {useThemeSettingsTabs} from '@settings/_lib/hooks/use-theme-settings-tabs';
import {ReactNode} from 'react';

const ThemeSettingsTabs = (): ReactNode => {
	const {themeTabs, pathname} = useThemeSettingsTabs();

	return <KbTabs tabs={themeTabs} pathname={pathname} />;
};

export default ThemeSettingsTabs;
