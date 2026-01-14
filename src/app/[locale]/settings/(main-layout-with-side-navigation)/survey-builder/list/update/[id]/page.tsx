'use client';

import React, {use} from 'react';
import {useTranslations} from 'next-intl';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {SETTINGS_SURVEY_BUILDER_ROUTES} from '@settings/_lib/constants/routes.constants';
import SurveyBuilderListForm from '@settings/_lib/components/survey-builder-list/survey-builder-list-form';
import {SurveyBuilderListFormLoading} from '@settings/_lib/components/survey-builder-list/survey-builder-list-form-loading';
import {useSurveyBuilderData} from '@settings/_lib/hooks/survey-builder-list/use-survey-builder-data';

const UpdateSurveyPage = ({params}: {params: Promise<{id: string}>}): React.ReactNode => {
	const {id} = use(params);
	const t = useTranslations('survey_builder');
	const {surveyData, categories, isLoading} = useSurveyBuilderData(id);

	if (isLoading) return <SurveyBuilderListFormLoading />;

	return (
		<>
			<KbBackWithTitle
				title={t('update_survey')}
				withBack
				withLocale
				route={SETTINGS_SURVEY_BUILDER_ROUTES.LIST}
			/>
			<SurveyBuilderListForm surveyData={surveyData} categories={categories} />
		</>
	);
};

export default UpdateSurveyPage;
