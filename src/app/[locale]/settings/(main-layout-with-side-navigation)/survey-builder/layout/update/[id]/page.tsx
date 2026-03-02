'use client';

import React from 'react';
import {useParams} from 'next/navigation';
import {SurveyBuilderLayoutSubmitForm} from '@settings/_lib/components/survey-builder/layouts/survey-builder-layout-submit-form';

const SurveyLayoutUpdatePage = (): React.ReactElement => {
	const {id} = useParams();

	return <SurveyBuilderLayoutSubmitForm id={id as string} />;
};

export default SurveyLayoutUpdatePage;
