'use client';

import React, {use} from 'react';
import AllJobsPublicList from '@locale/(public)/_lib/components/all-jobs-public-list/all-jobs-public-list';
import {Grid, GridCol} from '@mantine/core';
import PrimaryFilterCardWrapper from '@/core/ui/components/jb-primary-filter/primary-filter-card-wrapper';
import {useTranslations} from 'next-intl';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {allPublicJobsFilterSchema} from '@locale/(public)/_lib/utils/all-jobs-public-filter-schema';

const AllPublicJobs = (props: {
	searchParams: Promise<Record<string, string | string[]>>;
}): React.ReactNode => {
	const searchParams = use(props.searchParams);
	const t = useTranslations('filter');

	return (
		<Grid py="lg" gutter="lg">
			<GridCol span={{xs: 5, lg: 3}} p={0}>
				<PrimaryFilterCardWrapper
					filterSchema={allPublicJobsFilterSchema({t})}
					searchParams={searchParams}
					apiLink={JOBS_API_LINKS.JOB_POST_PUBLISHED}
				/>
			</GridCol>
			<GridCol span={{xs: 7, lg: 9}}>
				<AllJobsPublicList searchParams={searchParams} />
			</GridCol>
		</Grid>
	);
};

export default AllPublicJobs;
