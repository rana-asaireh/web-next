import React from 'react';
import EmployerProfile from '@users/_lib/components/employer/employer-profile/employer-profile';
import JbBack from '@core/ui/components/jb-back/jb-back';
import {ADMIN_ROUTES} from '@users/_lib/constants/constants';
import {useTranslations} from 'next-intl';
import {Grid, GridCol} from '@mantine/core';

const AdminEmployerProfile = (): React.ReactNode => {
	const t = useTranslations('employer');

	return (
		<>
			<Grid mb="sm">
				<GridCol span={6}>
					<JbBack
						title={t('employers_details')}
						route={ADMIN_ROUTES.ADMIN_EMPLOYERS}
					/>
				</GridCol>
			</Grid>
			<EmployerProfile />
		</>
	);
};
export default AdminEmployerProfile;
