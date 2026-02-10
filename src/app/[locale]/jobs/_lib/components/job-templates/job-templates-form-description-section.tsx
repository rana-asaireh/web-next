'use client';

import React from 'react';
import {Box, Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {
	getJobTemplateDescriptionSchema,
	getJobTemplateRequirementsSchema
} from '@jobs/_lib/utils/job-templates/job-templates.schema';
import CardWrapperWithTitle from '../card-wrapper-with-title/card-wrapper-with-title';

const JobTemplatesFormDescriptionSection = ({activeTab}: {activeTab: string}): React.ReactElement => {
	const t = useTranslations('job_templates');
	const descriptionSchema = getJobTemplateDescriptionSchema({activeTab});
	const requirementsSchema = getJobTemplateRequirementsSchema({activeTab});

	return (
		<Stack>
			<CardWrapperWithTitle title={t('job_description')}>
				<Box p="md">
					<KbInputsRenderer key={activeTab} inputSchema={descriptionSchema} />
				</Box>
			</CardWrapperWithTitle>
			<CardWrapperWithTitle title={t('job_requirements')}>
				<Box p="md">
					<KbInputsRenderer key={activeTab} inputSchema={requirementsSchema} />
				</Box>
			</CardWrapperWithTitle>
		</Stack>
	);
};

export default JobTemplatesFormDescriptionSection;
