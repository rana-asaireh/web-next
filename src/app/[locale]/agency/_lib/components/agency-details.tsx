'use client';

import React from 'react';
import {Box, Grid} from '@mantine/core';
import {useAgencyDetails} from '@agency/_lib/hooks/use-agency-details';
import {AgencyItemDetails} from '@agency/_lib/components/agency-item-details';
import {AgencyDetailsTabs} from '@agency/_lib/components/agency-details-tabs';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {AGENCY_ROUTES} from '@agency/_lib/constants/routes.constants';
import {useRouter} from 'next/navigation';

export const AgencyDetails = ({agencyId, queryString}: {agencyId: string; queryString: string}): React.ReactNode => {
	const router = useRouter();

	const {agency, handleChangeTab, agencyTabs} = useAgencyDetails({agencyId, router});
	if (!agency) return null;

	return (
		<Grid>
			<Grid.Col span={{base: 12, md: 3}}>
				<Box display={{md: 'none', base: 'block'}}>
					<KbBackWithTitle title={'Details'} withBack route={AGENCY_ROUTES.AGENCY_LIST} />
				</Box>
				<AgencyItemDetails agency={agency} queryString={queryString} />
			</Grid.Col>
			<Grid.Col span={{base: 12, md: 9}}>
				<AgencyDetailsTabs handleChangeTab={handleChangeTab} agencyTabs={agencyTabs} />
			</Grid.Col>
		</Grid>
	);
};
