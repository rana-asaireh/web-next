'use client';

import {use} from 'react';
import {Grid, GridCol, Stack, Title} from '@mantine/core';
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
import AdminJobsTopBar from '@jobs/_lib/components/admin-jobs-top-bar/admin-jobs-top-bar';
import JobsListLoading from '@jobs/admin-list/loading';
import {getJobsAdminFilterFormSchema} from '@jobs/_lib/utils/admin-jobs-filter-schema';
import JbStatisticCards from '@core/ui/components/jb-statistic-cards/jb-statistic-cards';
import {generateJobStatisticCardData} from '@jobs/_lib/utils/generate-job-statistic-data';
import {IStaticData} from '@jobs/_lib/models/admin-list.interface';

const Jobs = (props: {
	searchParams: Promise<Record<string, string | string[]>>;
}): React.ReactNode => {
	const searchParams = use(props.searchParams);
	const t = useTranslations('jobs');
	const queryString = convertSearchParamsToQueryString({searchParams});
	const {data, isLoading} = useJbFetch<IJobsList>({
		url: `${JOBS_API_LINKS.JOBS_LIST}${queryString}`
	});
	const jobsAdminFilterSchema = getJobsAdminFilterFormSchema({t});
	const {data: jobStatisticData, isLoading: isJobLoading} =
		useJbFetch<IStaticData>({url: JOBS_API_LINKS.ADMIN_BREAKDOWN});
	const statisticData = generateJobStatisticCardData({
		statisticData: jobStatisticData
	});
	const dataLength = data?.docs?.length;

	return (
		<Grid>
			<Title order={3} mb="md" ms="sm">
				{t('jobs', {count: ''})}
			</Title>
			<GridCol>
				<Stack h="100%">
					<JbStatisticCards
						statisticData={statisticData}
						isLoading={isJobLoading}
					/>
					<AdminJobsTopBar
						searchParams={searchParams}
						filterSchema={jobsAdminFilterSchema}
					/>
					{!!dataLength && (
						<JobsListWrapper>
							<ListCountPreview
								label={t('jobs', {
									count: data?.total
								})}
								number={data?.total as number}
							/>
							<JobsList searchParams={searchParams} />
						</JobsListWrapper>
					)}
					{isLoading && <JobsListLoading />}
					{!dataLength && !isLoading && <JbNoResultWrapper />}
				</Stack>
			</GridCol>
		</Grid>
	);
};

export default Jobs;
