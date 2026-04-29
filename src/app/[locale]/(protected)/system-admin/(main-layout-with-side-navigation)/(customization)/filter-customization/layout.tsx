'use client';

import React from 'react';
import {Stack} from '@mantine/core';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {useTranslations} from 'next-intl';
import KbTabs from '@core-adapter/_lib/components/kb-tabs/kb-tabs';
import {usePathname} from 'next/navigation';
import {getFilterCustomizationTabs} from '@system-admin/_lib/utils/filter-customization';

const Layout: React.FC<{children: React.ReactNode}> = ({children}) => {
	const t = useTranslations('customization');
	const pathname = usePathname();
	const tabs = getFilterCustomizationTabs({t});

	return (
		<Stack gap="sm">
			<KbBackWithTitle title={t('job_seeker_filter_configuration')} />
			<KbTabs tabs={tabs} pathname={pathname} tabSchema={{pb: 'lg'}} tabsWrapperSchema={{fw: 'normal'}} />
			{children}
		</Stack>
	);
};

export default Layout;
