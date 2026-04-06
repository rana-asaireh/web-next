import {Box, Flex, Text} from '@mantine/core';
import React from 'react';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {AGENCY_ROUTES} from '@agency/_lib/constants/routes.constants';
import KbTabs from '@core-adapter/_lib/components/kb-tabs/kb-tabs';
import {useTranslations} from 'next-intl';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {usePathname, useRouter} from 'next/navigation';
import {getActiveTab, getAgencyTabs} from '@agency/_lib/utils/agency';

export const AgencyDetailsTabs = ({agencyId}: {agencyId: string}): React.ReactNode => {
	const t = useTranslations('agency');
	const pathname = usePathname();
	const router = useRouter();
	const agencyTabs = getAgencyTabs({t, agencyId});
	const handleChangeTab = ({value}: {value: string}) => {
		router.push(`${AGENCY_ROUTES.AGENCY_BASE_ROUTE({agencyId, selectedTab: value})}`);
	};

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
				activeTab={getActiveTab({tabs: agencyTabs, pathname})}
				tabListSchema={{
					grow: true,
					w: '100%',
					mb: 'md'
				}}
			/>
		</>
	);
};
