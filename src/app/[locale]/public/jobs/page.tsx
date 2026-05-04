'use client';

import React, {use} from 'react';
import {Grid, Stack, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbPrimaryFilterCardWrapper} from '@core-adapter/_lib/components/kb-primary-filter-wrapper/kb-primary-filter-card-wrapper';
import {publicJobsListPrimaryFilterSchema} from '@jobs/_lib/utils/public-job/public-jobs-list-primary-filter-schema';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import PublicJobsList from '@jobs/_lib/components/public-jobs-list/public-jobs-list';
import JobsListWrapper from '@jobs/_lib/components/jobs-list/jobs-list-wrapper';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {useCurrentUserContext} from '@providers/current-user-provider';

const PublicJobsPage = (props: {searchParams: Promise<Record<string, string | string[]>>}): React.ReactNode => {
	const searchParams = use(props.searchParams);
	const tFilter = useTranslations('filter');
	const tJobs = useTranslations('public_jobs');
	const {settings} = useWebsiteSettings();
	const {userLightData} = useCurrentUserContext();
	const isAuthenticated = !!userLightData?.accessToken;
	const canShowSidebarFilter = !isAuthenticated && !settings?.hide_jobs_filter_from_candidate_side;
	const filterSchema = publicJobsListPrimaryFilterSchema({t: tFilter});

	return (
		<Grid gutter="md">
			{canShowSidebarFilter && (
				<Grid.Col span={{base: 12, md: 4}}>
					<KbPrimaryFilterCardWrapper
						filterSchema={filterSchema}
						apiLink={JOBS_API_LINKS.PUBLIC_JOBS_LIST_BASE}
						searchParamsUrl={{...searchParams, public_jobs: 'true'}}
					/>
				</Grid.Col>
			)}
			<Grid.Col span={{base: 12, md: canShowSidebarFilter ? 8 : 12}}>
				<Stack gap="sm">
					{!isAuthenticated && <Text fw={500}>{tJobs('all_jobs')}</Text>}
					<JobsListWrapper>
						<PublicJobsList
							searchParams={searchParams}
							// Authenticated: drawer filter inside KbPrimaryListLayout header
							// Guest: sidebar handles filtering, no drawer needed
							filterSchemaProps={
								!!isAuthenticated ? {filterSchema, apiLink: JOBS_API_LINKS.PUBLIC_JOBS_LIST} : undefined
							}
						/>
					</JobsListWrapper>
				</Stack>
			</Grid.Col>
		</Grid>
	);
};

export default PublicJobsPage;
