'use client';

import React, {ReactNode} from 'react';
import InterviewSettingsCustomizingFieldsForm from '@settings/_lib/components/interview-settings-customizing-fields/interview-settings-customizing-fields-form';
import {Stack} from '@mantine/core';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {useTranslations} from 'next-intl';
import {INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_ROUTES} from '@settings/_lib/constants/routes.constants';

const InterviewSettingsCustomizingFieldsCreatePage = (): ReactNode => {
	const t = useTranslations('interview_customizing_fields');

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
			<InterviewSettingsCustomizingFieldsForm />
		</Stack>
	);
};

export default InterviewSettingsCustomizingFieldsCreatePage;
