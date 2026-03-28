'use client';

import {SimpleGrid} from '@mantine/core';
import React from 'react';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import PublicJobCard from '../public-job-card/public-job-card';
import {useCurrentUser} from '@users/_lib/hooks/use-current-user';
import {IPublicJobSearchResponse} from '@jobs/_lib/models/public-job-search.interface';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {IKbPrimaryListLayoutProps} from '@theme/_lib/components/kb-primary-list-layout/models/kb-primary-list-layout.interface';
import PublicJobCardLoading from '../public-job-card/public-job-card-loading';

const PublicJobsList = ({
	searchParams,
	filterSchemaProps
}: {
	searchParams: Record<string, string | string[]>;
	filterSchemaProps?: IKbPrimaryListLayoutProps['filterSchemaProps'];
}): React.ReactNode => {
	const {userLightData} = useCurrentUser();
	const isAuthenticated = !!userLightData?.accessToken;
	const queryString = convertSearchParamsToQueryString({searchParams});
	const {data, isLoading, error} = useKbFetch<IPublicJobSearchResponse>({
		url: `${JOBS_API_LINKS.PUBLIC_JOBS_LIST}${queryString.startsWith('?') ? queryString.replace('?', '&') : queryString}`
	});
	const jobs = data?.hits?.hits || [];
	const totalItems = data?.hits?.total?.value || 0;
	const itemsPerPage = Number(searchParams?.limit) || 10;
	const totalPages = Math.ceil(totalItems / itemsPerPage);
	const currentPage = Number(searchParams?.page) || 1;
	const layoutType = isAuthenticated ? 'vertical' : 'horizontal';

	return (
		<KbPrimaryListLayout
			isLoading={isLoading}
			error={error}
			totalDocs={totalItems}
			page={currentPage}
			pages={totalPages}
			filterSchemaProps={filterSchemaProps}
			searchResetConfig={{canReset: true}}
			numberOfCards={20}
			contentLoading={<PublicJobCardLoading layout={layoutType} />}
		>
			<SimpleGrid cols={{base: 1, md: !isAuthenticated ? 1 : 2}}>
				{jobs.map((job) => (
					<PublicJobCard key={job._id} job={job} layout={layoutType} />
				))}
			</SimpleGrid>
		</KbPrimaryListLayout>
	);
};

export default PublicJobsList;
