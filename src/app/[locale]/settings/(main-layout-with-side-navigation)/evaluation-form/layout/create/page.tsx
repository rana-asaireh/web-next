'use client';

import React from 'react';
import {EvaluationFormLayoutSubmitForm} from '@settings/_lib/components/evaluation-form/layout/evaluation-form-layout-submit-form';
import {useTranslations} from 'next-intl';

const EvaluationFormLayoutCreatePage: React.FC = () => {
	const t = useTranslations('evaluation_form');
	const title = t('evaluation_form_layout_title_create');
	const submitLabel = t('save');

	return <EvaluationFormLayoutSubmitForm title={title} submitLabel={submitLabel} />;
};
export default EvaluationFormLayoutCreatePage;
