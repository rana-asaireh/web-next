import React from 'react';
import {Box, Flex, Grid, Skeleton} from '@mantine/core';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';

const renderFieldSkeletons = (count: number, prefix: string) =>
	Array.from({length: count}).map((_, index) => (
		<Box key={`${prefix}-${index}`}>
			<Skeleton h={14} w={`${40 + (index % 3) * 10}%`} mb={6} radius="sm" />
			<Skeleton h={44} radius="sm" />
		</Box>
	));

const CareerFairEventDetailsLoading: React.FC = () => (
	<Flex direction="column" gap="md">
		<Skeleton w={260} h={32} radius="sm" />

		<KbListPrimaryCard>
			<Grid>
				<Grid.Col span={{base: 12, lg: 6, xxl: 4}}>
					<Flex gap="md" direction="column">
						{renderFieldSkeletons(6, 'career-fair-event-form-first-col')}
					</Flex>
				</Grid.Col>
				<Grid.Col span={{base: 12, lg: 6, xxl: 4}}>
					<Flex gap="md" direction="column">
						<Skeleton h={250} radius="sm" />
						<Skeleton h={150} radius="sm" />
						{renderFieldSkeletons(1, 'career-fair-event-form-second-col')}
					</Flex>
				</Grid.Col>
			</Grid>
		</KbListPrimaryCard>

		<Flex justify="flex-end">
			<Skeleton w={160} h={44} radius="md" />
		</Flex>
	</Flex>
);

export default CareerFairEventDetailsLoading;
