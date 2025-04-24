import {Grid, GridCol, Skeleton} from '@mantine/core';
import React from 'react';

const AllJobsPublicListLoading = (): React.ReactNode => (
	<Grid w="100%" gutter="md">
		{Array.from({length: 10}).map((_, index) => (
			<GridCol span={{lg: 6}} key={index} pe="0">
				<Skeleton mb="xs" w="100%" h="211px" />
			</GridCol>
		))}
	</Grid>
);

export default AllJobsPublicListLoading;
