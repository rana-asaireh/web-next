'use client';

import React from 'react';
import {Box, Grid} from '@mantine/core';
import {AgencyItemDetails} from '@agency/_lib/components/agency-item-details';
import {AgencyDetailsTabs} from '@agency/_lib/components/agency-details-tabs';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {AGENCY_ROUTES} from '@agency/_lib/constants/routes.constants';
import {useRouter} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {getAgencyTabs} from '@agency/_lib/utils/agency';

export const AgencyDetails = ({agencyId}: {agencyId: string}): React.ReactNode => {
	const router = useRouter();
	const t = useTranslations('agency');
	const agencyTabs = getAgencyTabs({t, agencyId});
	const handleChangeTab = ({value}: {value: string}) => {
		router.push(`${AGENCY_ROUTES.AGENCY_BASE_ROUTE({agencyId, selectedTab: value})}`);
	};

	return (
		<Grid>
			<Grid.Col span={{base: 12, md: 3}}>
				<Box display={{md: 'none', base: 'block'}}>
					<KbBackWithTitle title={t('details')} withBack route={AGENCY_ROUTES.AGENCY_LIST} />
				</Box>
				<AgencyItemDetails agencyId={agencyId} />
			</Grid.Col>
			<Grid.Col span={{base: 12, md: 9}}>
				<AgencyDetailsTabs handleChangeTab={handleChangeTab} agencyTabs={agencyTabs} />
			</Grid.Col>
		</Grid>
	);
};
