'use client';

import React, {ReactNode, use} from 'react';
import {Card, Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import JbBack from '@/core/ui/components/jb-back/jb-back';
import {JOB_TEMPLATES_LINKS} from '@settings/_lib/constants/api';
import useJbFetch from '@/core/hooks/use-jb-fetch';
import {IJobTemplate} from '@settings/_lib/components/job-templates/models/job-templates-interface';
import EditJobTemplateForm from '@settings/_lib/components/job-templates/edit-job-template-form';
import EditJobTemplatesLoading from './loading';
import {JOB_TEMPLATE_SETTINGS_ROUTES} from '@settings/_lib/constants/constants';

const EditJobTemplate = (props: {
	params: Promise<{[key: string]: string}>;
}): ReactNode => {
	const params = use(props.params);
	const t = useTranslations('job_templates');

	const {data, isLoading} = useJbFetch<IJobTemplate>({
		url: JOB_TEMPLATES_LINKS.GET_JOB_TEMPLATE_DATA(params.jobTemplateId)
	});

	return (
		<Stack>
			<JbBack
				title={t('edit_template')}
				route={JOB_TEMPLATE_SETTINGS_ROUTES.JOB_TEMPLATES}
			/>
			<Card px={0} withBorder>
				{isLoading && <EditJobTemplatesLoading />}
				{data && !isLoading && <EditJobTemplateForm />}
			</Card>
		</Stack>
	);
};

export default EditJobTemplate;
