'use client';

import React, {use} from 'react';
import {EvaluationFormLayoutSubmitForm} from '@settings/_lib/components/evaluation-form/layout/evaluation-form-layout-submit-form';
import {useTranslations} from 'next-intl';

const EvaluationFormLayoutUpdatePage = (props: {
	params: Promise<{evaluationFormLayoutId: string}>;
}): React.ReactElement => {
	const t = useTranslations('evaluation_form');
	const params = use(props.params);
	const id = params['evaluationFormLayoutId'];
	const title = t('evaluation_form_layout_title_update');
	const submitLabel = t('update');

	return <EvaluationFormLayoutSubmitForm id={id} title={title} submitLabel={submitLabel} />;
};
export default EvaluationFormLayoutUpdatePage;
