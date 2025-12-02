import React from 'react';
import {useTranslations} from 'next-intl';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {SETTINGS_SURVEY_BUILDER_ROUTES} from '@settings/_lib/constants/routes.constants';
import {Text} from '@mantine/core';

const UpdateSurveyLayoutPage = (): React.ReactNode => {
	const t = useTranslations('survey_builder');

	return (
		<>
			<KbBackWithTitle
				title={t('update_survey_layout')}
				withBack
				withLocale
				route={SETTINGS_SURVEY_BUILDER_ROUTES.LAYOUT_LIST}
			/>
			<Text>Update Survey Layout Page</Text>
		</>
	);
};

export default UpdateSurveyLayoutPage;
