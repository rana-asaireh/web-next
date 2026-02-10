'use client';

import React from 'react';
import {Box} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {JOB_TEMPLATES_ROUTES} from '@jobs/_lib/constants/routes.constants';
import {useJobTemplatesData} from '@jobs/_lib/hooks/job-templates/use-job-templates-data';
import JobTemplatesForm from '@jobs/_lib/components/job-templates/job-templates-form';
import JobTemplatesFormLoading from '@jobs/_lib/components/job-templates/job-templates-form-loading';

const JobTemplatesCreatePage = (): React.ReactNode => {
	const t = useTranslations('job_templates');
	const {salaryScaleLevels, languageTabs, defaultLanguage, jobCodeSuggestion, isLoading} = useJobTemplatesData();

	return isLoading ? (
		<JobTemplatesFormLoading />
	) : (
		<Box>
			<KbBackWithTitle
				title={t('create_new_template')}
				withBack
				withLocale
				route={JOB_TEMPLATES_ROUTES.JOB_TEMPLATES}
			/>
			<JobTemplatesForm
				salaryScaleLevels={salaryScaleLevels}
				languageTabs={languageTabs}
				jobCodeSuggestion={jobCodeSuggestion}
				defaultLanguage={defaultLanguage}
			/>
		</Box>
	);
};

export default JobTemplatesCreatePage;
