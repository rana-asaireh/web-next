'use client';

import React from 'react';
import AllJobsPublicList from '@public-module/_lib/components/all-jobs-public-list/all-jobs-public-list';
import {Grid, GridCol} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {allPublicJobsFilterSchema} from '@public-module/_lib/utils/all-jobs-public-filter-schema';
import {KbPrimaryFilterCardWrapper} from '@core-adapter/_lib/components/kb-primary-filter-wrapper/kb-primary-filter-card-wrapper';

const AllJobsPublicWrapper = ({
	searchParams
}: {
	searchParams: Record<string, string | string[]>;
}): React.ReactNode => {
	const t = useTranslations('filter');

	return (
		<Grid py="lg" gutter="lg">
			<GridCol span={{xs: 5, lg: 3}} p={0}>
				<KbPrimaryFilterCardWrapper
					filterSchema={allPublicJobsFilterSchema({t})}
					searchParamsUrl={searchParams}
					apiLink={JOBS_API_LINKS.JOB_POST_PUBLISHED}
				/>
			</GridCol>
			<GridCol span={{xs: 7, lg: 9}}>
				<AllJobsPublicList searchParams={searchParams} />
			</GridCol>
		</Grid>
	);
};

export default AllJobsPublicWrapper;
