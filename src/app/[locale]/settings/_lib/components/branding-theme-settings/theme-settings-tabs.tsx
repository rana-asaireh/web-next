'use client';

import {ReactNode} from 'react';
import KbTabs from '@core-adapter/_lib/components/kb-tabs/kb-tabs';
import {useTranslations} from 'next-intl';
import {usePathname} from 'next/navigation';
import {getThemeTabs} from '@settings/_lib/utils/logo-and-theme';

const ThemeSettingsTabs = (): ReactNode => {
	const t = useTranslations();
	const pathname = usePathname();
	const themeTabs = getThemeTabs({t});

	return <KbTabs tabs={themeTabs} pathname={pathname} />;
};

export default ThemeSettingsTabs;
