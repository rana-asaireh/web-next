import React from 'react';
import {useTranslations} from 'next-intl';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {SETTINGS_SURVEY_BUILDER_ROUTES} from '@settings/_lib/constants/routes.constants';
import SurveyBuilderListForm from '@settings/_lib/components/survey-builder-list/survey-builder-list-form';

const CreateSurveyPage = (): React.ReactNode => {
	const t = useTranslations('survey_builder');

	return (
		<>
			<KbBackWithTitle
				title={t('create_survey')}
				withBack
				withLocale
				route={SETTINGS_SURVEY_BUILDER_ROUTES.LIST}
			/>
			<SurveyBuilderListForm />
		</>
	);
};

export default CreateSurveyPage;
