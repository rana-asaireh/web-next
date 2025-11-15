'use client';

import React, {ReactNode} from 'react';
import JobPostExtraFieldsForm from '@settings/_lib/components/job-post-extra-fields/job-post-extra-fields-form';
import {Stack} from '@mantine/core';
import {KbBackWithTitle} from '@/app/[locale]/(core-adapter)/_lib/components/kb-back-with-title/kb-back-with-title';
import {useTranslations} from 'next-intl';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {JOB_EXTRA_FIELDS_ROUTES} from '@settings/_lib/constants/routes.constants';

const JobPostExtraFieldsCreatePage = (): ReactNode => {
	const t = useTranslations('job_post_extra_fields');
	const backRoute = getRouteWithLocale({
		route: JOB_EXTRA_FIELDS_ROUTES.LIST_JOB_EXTRA_FIELDS
	});

	return (
		<Stack>
			<KbBackWithTitle
				withBack
				title={t('create_new_job_post_extra_field')}
				route={backRoute}
			/>
			<JobPostExtraFieldsForm />
		</Stack>
	);
};

export default JobPostExtraFieldsCreatePage;
