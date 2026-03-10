import React from 'react';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {Box} from '@mantine/core';
import KbCardFormWrapperWithTitle from '@core-adapter/_lib/components/kb-card-form-wrapper-with-title/kb-card-form-wrapper-with-title';
import {getJobTemplatesDescriptionAndRequirementsSchema} from '@jobs/_lib/utils/job-templates/job-templates-schema';

const JobTemplatesFormDescriptionAndRequirementsSection = ({activeTab}: {activeTab: string}): React.ReactNode => {
	const t = useTranslations('job_templates');
	const jobTemplatesDescriptionAndRequirementsSchemas = getJobTemplatesDescriptionAndRequirementsSchema({
		t,
		activeTab
	});

	return jobTemplatesDescriptionAndRequirementsSchemas.map(({title, schema}) => (
		<KbCardFormWrapperWithTitle key={title} title={title}>
			<Box p="md">
				<KbInputsRenderer key={activeTab} inputSchema={schema} />
			</Box>
		</KbCardFormWrapperWithTitle>
	));
};

export default JobTemplatesFormDescriptionAndRequirementsSection;
