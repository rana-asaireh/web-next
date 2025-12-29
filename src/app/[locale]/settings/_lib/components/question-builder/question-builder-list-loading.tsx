'use client';

import {Center, Flex, Skeleton, Stack, SimpleGrid} from '@mantine/core';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';

const QuestionBuilderListLoading = (): React.ReactNode => {
	const skeletonCards = Array.from({length: 10}, (_, index) => (
		<KbListPrimaryCard key={index}>
			<Flex w="100%" justify="space-between">
				<Stack gap="md">
					<Skeleton height={24} width="60%" />
					<Skeleton height={16} width="40%" />
					<Flex gap="sm">
						<Skeleton height={32} width={32} />
						<Skeleton height={32} width={32} />
					</Flex>
				</Stack>
				<Stack gap="xs" align="center">
					<Center w={80} h={80} bg="gray.0">
						<Skeleton height={32} width={32} />
					</Center>
					<Skeleton height={16} width="100%" />
				</Stack>
			</Flex>
		</KbListPrimaryCard>
	));

	return (
		<Stack gap="sm">
			<SimpleGrid cols={{base: 1, sm: 2, lg: 3}} spacing="sm">
				{skeletonCards}
			</SimpleGrid>
		</Stack>
	);
};

export default QuestionBuilderListLoading;
