'use client';

import {use} from 'react';
import AssessmentBuilderForm from '@settings/_lib/components/assessment-builder/assessment-builder-form';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {ASSESSMENT_BUILDER_API_LINKS} from '@settings/_lib/constants/api';
import {IAssessment} from '@settings/_lib/models/assessment-builder/assessment-builder.interface';
import AssessmentBuilderFormLoading from '@settings/_lib/components/assessment-builder/assessment-builder-form-loading';

const AssessmentBuilderUpdatePage = ({
	params
}: {
	params: Promise<{id: string}>;
}): React.ReactNode => {
	const {id} = use(params);

	// Fetch assessment data
	const {data: assessmentData, isLoading} = useKbFetch<IAssessment>({
		url: ASSESSMENT_BUILDER_API_LINKS.GET_BY_ID(id)
	});

	if (isLoading) {
		return <AssessmentBuilderFormLoading />;
	}

	return <AssessmentBuilderForm assessmentData={assessmentData} />;
};

export default AssessmentBuilderUpdatePage;
