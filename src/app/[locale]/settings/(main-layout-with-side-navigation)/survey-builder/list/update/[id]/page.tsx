'use client';

import React, {use} from 'react';
import {useTranslations} from 'next-intl';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {SETTINGS_SURVEY_BUILDER_ROUTES} from '@settings/_lib/constants/routes.constants';
import SurveyBuilderListForm from '@settings/_lib/components/survey-builder-list/survey-builder-list-form';
import {ISurvey} from '@settings/_lib/models/survey-builder-list.interface';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {SURVEY_BUILDER_API_LINKS} from '@settings/_lib/constants/api';
import {SurveyBuilderListFormLoading} from '@settings/_lib/components/survey-builder-list/survey-builder-list-form-loading';

const UpdateSurveyPage = ({params}: {params: Promise<{id: string}>}): React.ReactNode => {
	const {id} = use(params);
	const t = useTranslations('survey_builder');
	const {data: survey, isLoading} = useKbFetch<ISurvey>({
		url: SURVEY_BUILDER_API_LINKS.GET_SURVEY_BY_ID(id)
	});

	if (isLoading) return <SurveyBuilderListFormLoading />;

	return (
		<>
			<KbBackWithTitle
				title={t('update_survey')}
				withBack
				withLocale
				route={SETTINGS_SURVEY_BUILDER_ROUTES.LIST}
			/>
			<SurveyBuilderListForm surveyData={survey} />
		</>
	);
};

export default UpdateSurveyPage;
