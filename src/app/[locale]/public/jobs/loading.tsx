'use client';

import React from 'react';
import {Grid, Skeleton} from '@mantine/core';
import KbPrimaryListPageLoading from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-loading';
import {useCurrentUserContext} from '@providers/current-user-provider';
import PublicJobCardLoading from '@jobs/_lib/components/public-job-card/public-job-card-loading';

const PublicJobsLoading = (): React.ReactNode => {
	const {userLightData} = useCurrentUserContext();
	const isAuthenticated = !!userLightData?.accessToken;
	const layoutType = isAuthenticated ? 'vertical' : 'horizontal';

	return (
		<Grid gutter="md">
			{!isAuthenticated && (
				<Grid.Col span={{base: 12, md: 4}}>
					<Skeleton height={400} radius="md" />
				</Grid.Col>
			)}
			<Grid.Col span={{base: 12, md: !isAuthenticated ? 8 : 12}}>
				<KbPrimaryListPageLoading
					withFilter={isAuthenticated}
					cardSpan={!isAuthenticated ? 12 : {base: 12, md: 6}}
					contentLoading={<PublicJobCardLoading layout={layoutType} />}
				/>
			</Grid.Col>
		</Grid>
	);
};

export default PublicJobsLoading;
