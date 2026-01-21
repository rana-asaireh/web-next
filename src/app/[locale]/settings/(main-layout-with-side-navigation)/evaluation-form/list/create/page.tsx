'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {SETTINGS_EVALUATION_FORM_ROUTES} from '@settings/_lib/constants/routes.constants';
import EvaluationFormListForm from '@settings/_lib/components/evaluation-form/list/evaluation-form-list-form';
import {EvaluationFormListFormLoading} from '@settings/_lib/components/evaluation-form/list/evaluation-form-list-form-loading';
import {useEvaluationFormData} from '@settings/_lib/hooks/evaluation-form/use-evaluation-form-data';

const CreateEvaluationFormPage = (): React.ReactNode => {
	const t = useTranslations('evaluation_form');
	const {categories, isLoading} = useEvaluationFormData();

	if (isLoading) return <EvaluationFormListFormLoading />;

	return (
		<>
			<KbBackWithTitle
				title={t('create_new_evaluation_form')}
				withBack
				withLocale
				route={SETTINGS_EVALUATION_FORM_ROUTES.LIST}
			/>
			<EvaluationFormListForm categories={categories} />
		</>
	);
};

export default CreateEvaluationFormPage;
