import React from 'react';
import {useTranslations} from 'next-intl';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {SURVEY_BUILDER_LIST_ROUTES} from '@settings/_lib/constants/routes.constants';
import SurveyBuilderListForm from '@settings/_lib/components/survey-builder-list/survey-builder-list-form';

const CreateSurveyPage = (): React.ReactNode => {
	const t = useTranslations('survey_builder_list');

	return (
		<>
			<KbBackWithTitle
				title={t('create_survey')}
				withBack
				withLocale
				route={SURVEY_BUILDER_LIST_ROUTES.LIST}
			/>
			<SurveyBuilderListForm />
		</>
	);
};

export default CreateSurveyPage;
