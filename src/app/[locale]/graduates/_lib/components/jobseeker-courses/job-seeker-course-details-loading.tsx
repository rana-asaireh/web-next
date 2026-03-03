import React from 'react';
import {Stack, SimpleGrid, Grid, Skeleton} from '@mantine/core';

const JobSeekerCourseDetailsLoading: React.FC = () => {
	return (
		<Stack>
			<Skeleton h={200} radius="md" />
			<SimpleGrid cols={{base: 1, sm: 3}}>
				{Array.from({length: 3}).map((_, i) => (
					<Skeleton key={i} h={80} radius="md" />
				))}
			</SimpleGrid>
			<Grid>
				<Grid.Col span={{base: 12, lg: 8}}>
					<Skeleton h={300} radius="md" />
				</Grid.Col>
				<Grid.Col span={{base: 12, lg: 4}}>
					<Skeleton h={300} radius="md" />
				</Grid.Col>
			</Grid>
		</Stack>
	);
};

export default JobSeekerCourseDetailsLoading;
