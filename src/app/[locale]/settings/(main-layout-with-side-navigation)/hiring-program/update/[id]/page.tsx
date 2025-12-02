'use client';

import React, {use} from 'react';
import {Box} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {HIRING_PROGRAM_ROUTES} from '@settings/_lib/constants/routes.constants';

const HiringProgramUpdatePage = ({params}: {params: Promise<{id: string}>}): React.ReactNode => {
	const {id} = use(params);
	const t = useTranslations('hiring_program');

	return (
		<Box>
			<KbBackWithTitle
				title={t('update_hiring_program')}
				withBack={true}
				route={HIRING_PROGRAM_ROUTES.LIST}
				withLocale
			/>
			{/* Form will be implemented in Phase 2 */}
			<Box p="md">Coming soon - Hiring Program Form (ID: {id})</Box>
		</Box>
	);
};

export default HiringProgramUpdatePage;
