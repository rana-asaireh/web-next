'use client';

import React from 'react';
import {LanguagesAbbreviations} from '@/core/models/translation.interface';
import useJbFetch from '@/core/hooks/use-jb-fetch';
import {IPublicJobs} from '@jobs/_lib/models/landing-job-item.interface';
import {useLocale} from 'next-intl';
import {Flex, Grid, GridCol} from '@mantine/core';
import JbListPrimaryCard from '@/core/ui/components/jb-list-primary-card/jb-list-primary-card';
import PublicJobItem from '@jobs/_lib/components/public-jobs-list/public-job-item';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import PublicJobsTopBar from '@jobs/_lib/components/public-jobs-list/public-jobs-top-bar';
import JbPagination from '@/core/ui/components/jb-pagination/jb-pagination';
import {convertSearchParamsToQueryString} from '@/core/utils/general';
import AllJobsPublicListLoading from '@/app/[locale]/(public)/all-jobs/loading';
import {publicJobItem} from '@jobs/_lib/utils/public-job-item';
import JbNoResultWrapper from '@/core/ui/components/jb-no-result-found/jb-no-result-wrapper';

const AllJobsPublicList = ({
	searchParams
}: {
	searchParams: Record<string, string | string[]>;
}): React.ReactNode => {
	const locale = useLocale();
	const queryString = convertSearchParamsToQueryString({searchParams});
	const {data, isLoading} = useJbFetch<IPublicJobs>({
		url: `${JOBS_API_LINKS.JOB_POST_PUBLISHED}${queryString}`
	});
	const publicJobItems = publicJobItem({
		publicJobItems: data?.docs,
		locale: locale as LanguagesAbbreviations
	});

	return (
		<>
			<PublicJobsTopBar />
			{isLoading && <AllJobsPublicListLoading />}
			{data && !!data?.docs?.length && (
				<Grid gutter="md" w="100%">
					{publicJobItems?.map((publicJobItem) => (
						<GridCol span={{lg: 6}} key={publicJobItem._id} pe="0">
							<JbListPrimaryCard
								schema={{shadow: 'null', withBorder: false}}
							>
								<PublicJobItem publicJobItem={publicJobItem} />
							</JbListPrimaryCard>
						</GridCol>
					))}
					<Flex
						justify="flex-end"
						mt="lg"
						wrap="wrap"
						align="center"
						gap="sm"
						w="100%"
					>
						<JbPagination
							page={data.page}
							pages={data.pages}
							queryString={queryString}
						/>
					</Flex>
				</Grid>
			)}
			{!isLoading && !data?.docs?.length && (
				<GridCol h="100vh" pe="0">
					<JbNoResultWrapper />
				</GridCol>
			)}
		</>
	);
};

export default AllJobsPublicList;
