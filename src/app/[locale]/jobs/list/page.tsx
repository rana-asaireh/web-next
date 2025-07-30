'use client';

import {use} from 'react';
import {Grid, GridCol, Stack} from '@mantine/core';
import JobsListLoading from '@jobs/list/loading';
import JobsList from '@jobs/_lib/components/jobs-list/jobs-list';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import JobsListWrapper from '@jobs/_lib/components/jobs-list/jobs-list-wrapper';
import {IJobsList} from '@jobs/_lib/models/jobs-list';
import {useTranslations} from 'next-intl';
import ListCountPreview from '@jobs/_lib/components/list-count-preview/list-count-preview';
import React from 'react';
import {jobsListPrimaryFilterSchema} from '../_lib/utils/jobs-list-primary-filter-schema';
import JobsTopBar from '@jobs/_lib/components/jobs-top-bar/jobs-top-bar';
import {KbPrimaryFilterCardWrapper} from '@core-adapter/_lib/components/kb-primary-filter-wrapper/kb-primary-filter-card-wrapper';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {KbNoResultWrapper} from '@bloovo/web-core/ui';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';

const Jobs = (props: {
	searchParams: Promise<Record<string, string | string[]>>;
}): React.ReactNode => {
	const searchParams = use(props.searchParams);
	const t = useTranslations('filter');
	const jobsTranslation = useTranslations('jobs');
	const queryString = convertSearchParamsToQueryString({searchParams});
	const {data, isLoading} = useKbFetch<IJobsList>({
		url: `${JOBS_API_LINKS.JOBS_LIST}${queryString}`
	});

	return (
		<Grid>
			<GridCol span={{xs: 5, lg: 3}} pe={0}>
				<KbPrimaryFilterCardWrapper
					filterSchema={jobsListPrimaryFilterSchema({t})}
					searchParamsUrl={searchParams}
					apiLink={JOBS_API_LINKS.JOBS_LIST}
				/>
			</GridCol>
			<GridCol span={{xs: 7, lg: 9}}>
				<Stack h="100%">
					<JobsTopBar />
					{!!data?.docs?.length && (
						<JobsListWrapper>
							<ListCountPreview
								label={jobsTranslation('jobs', {
									count: data?.total
								})}
								number={data?.total as number}
							/>
							<JobsList searchParams={searchParams} />
						</JobsListWrapper>
					)}
					{isLoading && <JobsListLoading />}
					{!data?.docs?.length && !isLoading && <KbNoResultWrapper />}
				</Stack>
			</GridCol>
		</Grid>
	);
};

export default Jobs;
