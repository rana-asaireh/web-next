'use client';

import React from 'react';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {IPublicJobs} from '@jobs/_lib/models/landing-job-item.interface';
import {useLocale} from 'next-intl';
import {Flex, Grid, GridCol} from '@mantine/core';
import PublicJobItem from '@jobs/_lib/components/public-jobs-list/public-job-item';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import PublicJobsTopBar from '@jobs/_lib/components/public-jobs-list/public-jobs-top-bar';
import AllJobsPublicListLoading from '@public-module/(public-with-header)/all-jobs/loading';
import {publicJobItem} from '@jobs/_lib/utils/public-job-item';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {KbListPrimaryCard, KbNoResultWrapper} from '@bloovo/web-core/ui';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import {KbPagination} from '@core-adapter/_lib/components/kb-pagination/kb-pagination';

const AllJobsPublicList = ({
	searchParams
}: {
	searchParams: Record<string, string | string[]>;
}): React.ReactNode => {
	const locale = useLocale();
	const queryString = convertSearchParamsToQueryString({searchParams});
	const {data, isLoading} = useKbFetch<IPublicJobs>({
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
							<KbListPrimaryCard
								schema={{shadow: 'null', withBorder: false}}
							>
								<PublicJobItem publicJobItem={publicJobItem} />
							</KbListPrimaryCard>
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
						<KbPagination
							page={data.page}
							pages={data.pages}
							queryString={queryString}
						/>
					</Flex>
				</Grid>
			)}
			{!isLoading && !data?.docs?.length && (
				<GridCol h="100vh" pe="0">
					<KbNoResultWrapper />
				</GridCol>
			)}
		</>
	);
};

export default AllJobsPublicList;
