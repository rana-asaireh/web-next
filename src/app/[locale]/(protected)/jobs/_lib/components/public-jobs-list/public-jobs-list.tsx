'use client';

import {SimpleGrid} from '@mantine/core';
import React from 'react';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import PublicJobCard from '../public-job-card/public-job-card';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {IPublicJobSearchResponse} from '@jobs/_lib/models/public-job-search.interface';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {IKbPrimaryListLayoutProps} from '@theme/_lib/components/kb-primary-list-layout/models/kb-primary-list-layout.interface';
import PublicJobCardLoading from '../public-job-card/public-job-card-loading';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';
import {PUBLIC_JOBS_ROUTES} from '@jobs/_lib/constants/routes.constants';

const PublicJobsList = ({
	searchParams,
	filterSchemaProps
}: {
	searchParams: Record<string, string | string[]>;
	filterSchemaProps?: IKbPrimaryListLayoutProps['filterSchemaProps'];
}): React.ReactNode => {
	const {userLightData} = useCurrentUserContext();
	const isAuthenticated = !!userLightData?.accessToken;
	const queryString = convertSearchParamsToQueryString({searchParams});
	const {data, isLoading, error} = useKbFetch<IPublicJobSearchResponse>({
		url: `${JOBS_API_LINKS.PUBLIC_JOBS_LIST}${queryString.startsWith('?') ? queryString.replace('?', '&') : queryString}`
	});
	const dataHits = data?.hits;
	const jobs = dataHits?.hits || [];
	const totalItems = dataHits?.total?.value || 0;
	const itemsPerPage = Number(searchParams?.limit) || 10;
	const totalPages = Math.ceil(totalItems / itemsPerPage);
	const currentPage = Number(searchParams?.page) || 1;
	const layoutType = isAuthenticated ? 'vertical' : 'horizontal';
	const cols = {base: 1, md: !isAuthenticated ? 1 : 2};

	return (
		<KbPrimaryListLayout
			isLoading={isLoading}
			error={error}
			totalDocs={totalItems}
			page={currentPage}
			pages={totalPages}
			filterSchemaProps={filterSchemaProps}
			searchResetConfig={{canReset: true}}
			numberOfCards={10}
			contentLoading={<PublicJobCardLoading layout={layoutType} />}
		>
			<SimpleGrid cols={cols}>
				{jobs.map((job) => (
					<KbLink key={job._id} href={`${PUBLIC_JOBS_ROUTES.PUBLIC_JOB_DETAILS(job._id)}`}>
						<PublicJobCard job={job} layout={layoutType} />
					</KbLink>
				))}
			</SimpleGrid>
		</KbPrimaryListLayout>
	);
};

export default PublicJobsList;
