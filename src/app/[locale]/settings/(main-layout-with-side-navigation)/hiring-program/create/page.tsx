import React from 'react';
import {Box} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {HIRING_PROGRAM_ROUTES} from '@settings/_lib/constants/routes.constants';

const HiringProgramCreatePage = (): React.ReactNode => {
	const t = useTranslations('hiring_program');

	return (
		<Box>
			<KbBackWithTitle
				title={t('create_new_hiring_program')}
				withBack={true}
				route={HIRING_PROGRAM_ROUTES.LIST}
				withLocale
			/>
			{/* Form will be implemented in Phase 2 */}
			<Box p="md">Coming soon - Hiring Program Form</Box>
		</Box>
	);
};

export default HiringProgramCreatePage;
