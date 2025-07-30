'use client';

import React from 'react';
import EmployerProfile from '@users/_lib/components/employer/employer-profile/employer-profile';
import {ADMIN_EMPLOYERS_ROUTES} from '@users/_lib/constants/constants';
import {useTranslations} from 'next-intl';
import {Grid, GridCol} from '@mantine/core';
import {KbBack} from '@core-adapter/_lib/components/kb-back/kb-back';

const AdminEmployerProfile = (): React.ReactNode => {
	const t = useTranslations('employer');

	return (
		<>
			<Grid mb="sm">
				<GridCol span={6}>
					<KbBack
						title={t('employers_details')}
						route={ADMIN_EMPLOYERS_ROUTES.ADMIN_EMPLOYERS}
					/>
				</GridCol>
			</Grid>
			<EmployerProfile />
		</>
	);
};
export default AdminEmployerProfile;
