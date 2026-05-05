'use client';

import React from 'react';
import {Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import KbTabs from '@core-adapter/_lib/components/kb-tabs/kb-tabs';
import {usePathname} from 'next/navigation';
import {getJobCustomizationTabs} from '@system-admin/_lib/utils/customization';

const Layout: React.FC<{children: React.ReactNode}> = ({children}) => {
	const t = useTranslations('customization');
	const pathname = usePathname();
	const tabs = getJobCustomizationTabs({t});

	return (
		<Stack>
			<KbTabs tabs={tabs} pathname={pathname} tabSchema={{py: 'lg'}} tabsWrapperSchema={{fw: 'normal'}} />
			{children}
		</Stack>
	);
};

export default Layout;
