'use client';

import React, {use} from 'react';
import {EvaluationFormLayoutSubmitForm} from '@settings/_lib/components/evaluation-form/layout/evaluation-form-layout-submit-form';

const EvaluationFormLayoutUpdatePage = (props: {
	params: Promise<{evaluationFormLayoutId: string}>;
}): React.ReactElement => {
	const params = use(props.params);
	const id = params['evaluationFormLayoutId'];

	return <EvaluationFormLayoutSubmitForm id={id} />;
};
export default EvaluationFormLayoutUpdatePage;
