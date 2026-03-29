'use client';

import React from 'react';
import {Box, Grid} from '@mantine/core';
import {AgencyItemDetails} from '@agency/_lib/components/agency-item-details';
import {AgencyDetailsTabs} from '@agency/_lib/components/agency-details-tabs';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {AGENCY_ROUTES} from '@agency/_lib/constants/routes.constants';
import {useRouter} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {useAgencyDetails} from '@agency/_lib/hooks/use-agency-details';

export const AgencyDetails = ({agencyId}: {agencyId: string}): React.ReactNode => {
	const router = useRouter();
	const t = useTranslations('agency');
	const {agency, handleChangeTab, agencyTabs, statistics} = useAgencyDetails({agencyId, router});

	if (!agency) return null;

	return (
		<Grid>
			<Grid.Col span={{base: 12, md: 3}}>
				<Box display={{md: 'none', base: 'block'}}>
					<KbBackWithTitle title={t('details')} withBack route={AGENCY_ROUTES.AGENCY_LIST} />
				</Box>
				<AgencyItemDetails agency={agency} queryString={''} statistics={statistics} />
			</Grid.Col>
			<Grid.Col span={{base: 12, md: 9}}>
				<AgencyDetailsTabs handleChangeTab={handleChangeTab} agencyTabs={agencyTabs} />
			</Grid.Col>
		</Grid>
	);
};
