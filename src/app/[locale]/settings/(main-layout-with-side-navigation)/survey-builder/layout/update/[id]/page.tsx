'use client';

import React, {use} from 'react';
import {SurveyBuilderLayoutSubmitForm} from '@settings/_lib/components/survey-builder/layouts/survey-builder-layout-submit-form';

const SurveyLayoutUpdatePage = (props: {params: Promise<{id: string}>}): React.ReactElement => {
	const params = use(props.params);
	const id = params.id;

	return <SurveyBuilderLayoutSubmitForm id={id} />;
};

export default SurveyLayoutUpdatePage;
