'use client';

import React, {use} from 'react';
import {useTranslations} from 'next-intl';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {SETTINGS_EVALUATION_FORM_ROUTES} from '@settings/_lib/constants/routes.constants';
import EvaluationFormListForm from '@settings/_lib/components/evaluation-form/list/evaluation-form-list-form';
import {EvaluationFormListFormLoading} from '@settings/_lib/components/evaluation-form/list/evaluation-form-list-form-loading';
import {useEvaluationFormData} from '@settings/_lib/hooks/evaluation-form/use-evaluation-form-data';

const UpdateEvaluationFormPage = ({params}: {params: Promise<{id: string}>}): React.ReactNode => {
	const {id} = use(params);
	const t = useTranslations('evaluation_form');
	const {evaluationFormData, categories, isLoading} = useEvaluationFormData(id);

	if (isLoading) return <EvaluationFormListFormLoading />;

	return (
		<>
			<KbBackWithTitle
				title={t('update_evaluation_form')}
				withBack
				withLocale
				route={SETTINGS_EVALUATION_FORM_ROUTES.LIST}
			/>
			<EvaluationFormListForm evaluationFormData={evaluationFormData} categories={categories} />
		</>
	);
};

export default UpdateEvaluationFormPage;
