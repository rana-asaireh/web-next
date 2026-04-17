'use client';

import {ReactNode} from 'react';
import KbTabs from '@core-adapter/_lib/components/kb-tabs/kb-tabs';
import {useTranslations} from 'next-intl';
import {usePathname} from 'next/navigation';
import {getDashboardTabs} from '@locale/dashboard/_lib/utils/dashboard-tabs';
import {Flex} from '@mantine/core';

const DashboardTabs = ({rightSection}: {rightSection?: ReactNode}): ReactNode => {
	const t = useTranslations('dashboard');
	const pathname = usePathname();
	const tabs = getDashboardTabs({t});

	return (
		<Flex justify="space-between" align="center">
			<KbTabs tabs={tabs} pathname={pathname} />
			{rightSection}
		</Flex>
	);
};

export default DashboardTabs;
