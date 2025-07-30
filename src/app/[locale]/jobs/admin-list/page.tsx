'use client';

import {use} from 'react';
import {Grid, GridCol, Stack, Title} from '@mantine/core';
import JobsList from '@jobs/_lib/components/jobs-list/jobs-list';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import JobsListWrapper from '@jobs/_lib/components/jobs-list/jobs-list-wrapper';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {IJobsList} from '@jobs/_lib/models/jobs-list';
import {useTranslations} from 'next-intl';
import ListCountPreview from '@jobs/_lib/components/list-count-preview/list-count-preview';
import React from 'react';
import AdminJobsTopBar from '@jobs/_lib/components/admin-jobs-top-bar/admin-jobs-top-bar';
import JobsListLoading from '@jobs/admin-list/loading';
import {getJobsAdminFilterFormSchema} from '@jobs/_lib/utils/admin-jobs-filter-schema';
import {generateJobStatisticCardData} from '@jobs/_lib/utils/generate-job-statistic-data';
import {IStaticData} from '@jobs/_lib/models/admin-list.interface';
import {KbStatisticCards, KbNoResultWrapper} from '@bloovo/web-core/ui';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';

const Jobs = (props: {
	searchParams: Promise<Record<string, string | string[]>>;
}): React.ReactNode => {
	const searchParams = use(props.searchParams);
	const t = useTranslations('jobs');
	const queryString = convertSearchParamsToQueryString({searchParams});
	const {data, isLoading} = useKbFetch<IJobsList>({
		url: `${JOBS_API_LINKS.JOBS_LIST}${queryString}`
	});
	const jobsAdminFilterSchema = getJobsAdminFilterFormSchema({t});
	const {data: jobStatisticData, isLoading: isJobLoading} =
		useKbFetch<IStaticData>({url: JOBS_API_LINKS.ADMIN_BREAKDOWN});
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
					<KbStatisticCards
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
					{!dataLength && !isLoading && <KbNoResultWrapper />}
				</Stack>
			</GridCol>
		</Grid>
	);
};

export default Jobs;
