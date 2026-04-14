'use client';

import React from 'react';
import {EvaluationFormLayoutSubmitForm} from '@settings/_lib/components/evaluation-form/layout/evaluation-form-layout-submit-form';
import {useTranslations} from 'next-intl';
import {useParams} from 'next/navigation';

const EvaluationFormLayoutUpdatePage = (): React.ReactElement => {
	const t = useTranslations('evaluation_form');
	const params = useParams();
	const id = params['evaluationFormLayoutId'] as string;
	const title = t('evaluation_form_layout_title_update');
	const submitLabel = t('update');

	return <EvaluationFormLayoutSubmitForm id={id} title={title} submitLabel={submitLabel} />;
};
export default EvaluationFormLayoutUpdatePage;
