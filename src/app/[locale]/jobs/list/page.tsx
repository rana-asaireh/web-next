'use client';

import {use} from 'react';
import {Grid, GridCol, Stack} from '@mantine/core';
import JobsListLoading from '@jobs/list/loading';
import JobsList from '@jobs/_lib/components/jobs-list/jobs-list';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import JobsListWrapper from '@jobs/_lib/components/jobs-list/jobs-list-wrapper';
import useJbFetch from '@/core/hooks/use-jb-fetch';
import {IJobsList} from '@jobs/_lib/models/jobs-list';
import {convertSearchParamsToQueryString} from '@/core/utils/general';
import JbNoResultWrapper from '@/core/ui/components/jb-no-result-found/jb-no-result-wrapper';
import {useTranslations} from 'next-intl';
import ListCountPreview from '@jobs/_lib/components/list-count-preview/list-count-preview';
import React from 'react';
import PrimaryFilterCardWrapper from '@/core/ui/components/jb-primary-filter/primary-filter-card-wrapper';
import {jobsListPrimaryFilterSchema} from '../_lib/utils/jobs-list-primary-filter-schema';
import JobsTopBar from '@jobs/_lib/components/jobs-top-bar/jobs-top-bar';

const Jobs = (props: {
	searchParams: Promise<Record<string, string | string[]>>;
}): React.ReactNode => {
	const searchParams = use(props.searchParams);
	const t = useTranslations('filter');
	const jobsTranslation = useTranslations('jobs');
	const queryString = convertSearchParamsToQueryString({searchParams});
	const {data, isLoading} = useJbFetch<IJobsList>({
		url: `${JOBS_API_LINKS.JOBS_LIST}${queryString}`
	});

	return (
		<Grid>
			<GridCol span={{xs: 5, lg: 3}} pe={0}>
				<PrimaryFilterCardWrapper
					filterSchema={jobsListPrimaryFilterSchema({t})}
					searchParams={searchParams}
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
					{!data?.docs?.length && !isLoading && <JbNoResultWrapper />}
				</Stack>
			</GridCol>
		</Grid>
	);
};

export default Jobs;
