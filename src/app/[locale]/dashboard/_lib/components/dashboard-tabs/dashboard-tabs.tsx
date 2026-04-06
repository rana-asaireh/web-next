'use client';

import {ReactNode} from 'react';
import KbTabs from '@core-adapter/_lib/components/kb-tabs/kb-tabs';
import {useTranslations} from 'next-intl';
import {usePathname} from 'next/navigation';
import {getDashboardTabs} from '@locale/dashboard/_lib/utils/dashboard-tabs';

const DashboardTabs = (): ReactNode => {
	const t = useTranslations('dashboard');
	const pathname = usePathname();
	const tabs = getDashboardTabs({t});

	return <KbTabs tabs={tabs} pathname={pathname} />;
};

export default DashboardTabs;
