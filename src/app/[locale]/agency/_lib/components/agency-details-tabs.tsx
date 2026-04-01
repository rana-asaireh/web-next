import {Box, Flex, Text} from '@mantine/core';
import React from 'react';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {AGENCY_ROUTES} from '@agency/_lib/constants/routes.constants';
import KbTabs from '@core-adapter/_lib/components/kb-tabs/kb-tabs';
import {useTranslations} from 'next-intl';
import {IKbTab} from '@bloovo/web-core/ui';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {usePathname} from 'next/navigation';

export const AgencyDetailsTabs = ({
	handleChangeTab,
	agencyTabs
}: {
	handleChangeTab: ({value}: {value: string}) => void;
	agencyTabs: IKbTab[];
}): React.ReactNode => {
	const t = useTranslations('agency');
	const pathname = usePathname();
	const activeTab = agencyTabs.find((tab) => pathname.includes(tab.value))?.value || agencyTabs[0]?.value;

	return (
		<>
			<Box display={{md: 'block', base: 'none'}}>
				<KbBackWithTitle
					title={t('details')}
					withBack
					route={getRouteWithLocale({route: AGENCY_ROUTES.AGENCY_LIST})}
				/>
			</Box>
			<Flex w="100%" justify="space-between" align="center" display={{base: 'block', md: 'none'}}>
				<Text fw={700} fz={{base: 'md', sm: '18'}} mb={0}>
					{t('details')}
				</Text>
			</Flex>
			<KbTabs
				tabs={agencyTabs}
				tabSchema={{
					bg: '#ffffff',
					p: 'md',
					mt: {base: 'none', md: 'xs'},
					style: {
						borderInlineEnd: '1px solid #eeeeee'
					}
				}}
				tabsWrapperSchema={{
					w: '100%',
					bdrs: 'lg',
					bgRadius: true,
					fw: 300
				}}
				onTabChange={(value) => handleChangeTab({value})}
				activeTab={activeTab}
				tabListSchema={{
					grow: true,
					w: '100%',
					mb: 'md'
				}}
			/>
		</>
	);
};
