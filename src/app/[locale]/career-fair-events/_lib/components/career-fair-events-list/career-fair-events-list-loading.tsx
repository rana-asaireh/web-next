'use client';

import {ReactNode} from 'react';
import {SimpleGrid, Flex, Box, Group, Skeleton} from '@mantine/core';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';

const CareerFairEventsListLoading = (): ReactNode => {
	return (
		<SimpleGrid spacing="sm" cols={{sm: 1, lg: 2}}>
			{Array.from({length: 5}).map((_, index) => (
				<KbListPrimaryCard key={`career-fair-events-loading-${index}`}>
					<Flex align="flex-start" gap="sm">
						<Box w={123}>
							<Skeleton h={123} radius="md" />
						</Box>
						<Flex gap="xs" direction="column" flex={1} miw={0}>
							<Skeleton h={18} w="45%" radius="sm" />
							{Array.from({length: 6}).map((__, detailIndex) => (
								<Skeleton
									key={`career-fair-events-detail-${index}-${detailIndex}`}
									h={13}
									w={`${80 - detailIndex * 10}%`}
									radius="sm"
								/>
							))}
						</Flex>
						<Group gap="xs">
							{Array.from({length: 5}).map((__, actionIndex) => (
								<Skeleton
									key={`career-fair-events-action-${index}-${actionIndex}`}
									h={36}
									w={36}
									radius="md"
								/>
							))}
						</Group>
					</Flex>
				</KbListPrimaryCard>
			))}
		</SimpleGrid>
	);
};

export default CareerFairEventsListLoading;
