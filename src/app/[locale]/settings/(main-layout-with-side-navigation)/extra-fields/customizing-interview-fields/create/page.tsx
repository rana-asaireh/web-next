'use client';

import React, {ReactNode} from 'react';
import InterviewExtraFieldsForm from '@settings/_lib/components/interview-extra-fields/interview-extra-fields-form';
import {Stack} from '@mantine/core';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {useTranslations} from 'next-intl';
import {INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_ROUTES} from '@settings/_lib/constants/routes.constants';

const InterviewExtraFieldsCreatePage = (): ReactNode => {
	const t = useTranslations('interview_extra_fields');

	return (
		<Stack>
			<KbBackWithTitle
				withBack
				title={t('create_new_interview_extra_field')}
				route={
					INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_ROUTES.LIST_INTERVIEW_EXTRA_FIELDS
				}
				withLocale
			/>
			<InterviewExtraFieldsForm />
		</Stack>
	);
};

export default InterviewExtraFieldsCreatePage;
