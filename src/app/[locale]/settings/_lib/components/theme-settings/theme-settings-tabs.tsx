'use client';

import {KbTabs} from '@bloovo/web-core/ui';
import {useThemeSettingsTabs} from '@settings/_lib/hooks/use-theme-settings-tabs';
import {ReactNode} from 'react';

const ThemeSettingsTabs = (): ReactNode => {
	const {themeTabs, activeTab, handleTabChange} = useThemeSettingsTabs();

	return (
		<KbTabs
			items={themeTabs}
			value={activeTab}
			onChange={handleTabChange}
		/>
	);
};

export default ThemeSettingsTabs;
