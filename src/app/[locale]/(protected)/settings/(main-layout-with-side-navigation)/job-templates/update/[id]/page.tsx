'use client';

import React, {use} from 'react';
import {Box} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {JOB_TEMPLATES_ROUTES} from '@jobs/_lib/constants/routes.constants';
import {useJobTemplatesData} from '@jobs/_lib/hooks/job-templates/use-job-templates-data';
import JobTemplatesForm from '@jobs/_lib/components/job-templates/job-templates-form';
import JobTemplatesFormLoading from '@jobs/_lib/components/job-templates/job-templates-form-loading';

const JobTemplatesUpdatePage = ({params}: {params: Promise<{id: string}>}): React.ReactElement => {
	const {id} = use(params);
	const t = useTranslations('job_templates');
	const {salaryScaleLevels, languageTabs, jobTemplateData, defaultLanguage, isLoading} = useJobTemplatesData({
		templateId: id
	});

	return isLoading ? (
		<JobTemplatesFormLoading />
	) : (
		<Box>
			<KbBackWithTitle
				title={t('update_template')}
				withBack
				withLocale
				route={JOB_TEMPLATES_ROUTES.JOB_TEMPLATES}
			/>
			<JobTemplatesForm
				salaryScaleLevels={salaryScaleLevels}
				jobTemplateData={jobTemplateData}
				languageTabs={languageTabs}
				defaultLanguage={defaultLanguage}
			/>
		</Box>
	);
};

export default JobTemplatesUpdatePage;
