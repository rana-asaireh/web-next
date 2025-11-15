'use client';

import {use} from 'react';
import {Stack, Skeleton} from '@mantine/core';
import JobPostExtraFieldsForm from '@settings/_lib/components/job-post-extra-fields/job-post-extra-fields-form';
import {useTranslations} from 'next-intl';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {JOB_EXTRA_FIELDS_ROUTES} from '@settings/_lib/constants/routes.constants';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {JOB_POST_EXTRA_FIELDS_API_LINKS} from '@settings/_lib/constants/api';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {formatInputBuilderItemFormDefaultValue} from '@/app/[locale]/settings/_lib/utils/input-builder/input-builder.utils';
import {IInputBuilderData} from '@/app/[locale]/settings/_lib/models/input-builder/input-builder.interface';

const JobPostExtraFieldsUpdatePage = ({
	params
}: {
	params: Promise<{id: string}>;
}): React.ReactNode => {
	const {id} = use(params);
	const t = useTranslations('job_post_extra_fields');
	const backRoute = getRouteWithLocale({
		route: JOB_EXTRA_FIELDS_ROUTES.LIST_JOB_EXTRA_FIELDS
	});

	// Fetch extra field data
	const {data: extraFieldData} = useKbFetch<IInputBuilderData>({
		url: id ? JOB_POST_EXTRA_FIELDS_API_LINKS.GET_BY_ID(id) : '',
		shouldHitApi: !!id
	});

	// Form skeleton component
	const FormSkeleton = (): React.ReactNode => (
		<KbListPrimaryCard>
			<Stack gap="md">
				<Skeleton height={40} radius="sm" />
				<Skeleton height={40} radius="sm" />
				<Skeleton height={40} radius="sm" />
				<Skeleton height={100} radius="sm" />
				<Skeleton height={40} radius="sm" width={120} />
			</Stack>
		</KbListPrimaryCard>
	);

	if (!extraFieldData) {
		return <FormSkeleton />;
	}

	const formattedData = formatInputBuilderItemFormDefaultValue({
		inputBuilderItem: extraFieldData
	});

	return (
		<Stack>
			<KbBackWithTitle
				title={t('update_job_post_extra_field')}
				withBack={true}
				route={backRoute}
			/>

			<JobPostExtraFieldsForm extraFieldData={formattedData} />
		</Stack>
	);
};

export default JobPostExtraFieldsUpdatePage;
