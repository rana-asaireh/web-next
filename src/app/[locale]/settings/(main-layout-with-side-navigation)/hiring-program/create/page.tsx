import React from 'react';
import {Box} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {HIRING_PROGRAM_ROUTES} from '@settings/_lib/constants/routes.constants';
import HiringProgramForm from '@settings/_lib/components/hiring-program/hiring-program-form';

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
			<HiringProgramForm />
		</Box>
	);
};

export default HiringProgramCreatePage;
