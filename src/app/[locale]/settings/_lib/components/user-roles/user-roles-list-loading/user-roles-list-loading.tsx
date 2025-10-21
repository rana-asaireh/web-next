'use client';

import {
	Center,
	Flex,
	Skeleton,
	Stack,
	CardSection,
	SimpleGrid,
	Box
} from '@mantine/core';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';

const UserRolesListLoading = (): React.ReactNode => {
	const skeletonCards = Array.from({length: 10}, (_, index) => (
		<KbListPrimaryCard key={index}>
			<Box h="250" pos="relative">
				<CardSection h="142" mb="24">
					<Center h="100%" w="100%" bg="gray.0">
						<Skeleton height={64} width={64} />
					</Center>
				</CardSection>
				<Stack align="center" justify="center">
					<Skeleton height={20} width="50%" />
					<Flex gap="md">
						<Skeleton height={32} width={32} />
						<Skeleton height={32} width={32} />
					</Flex>
				</Stack>
			</Box>
		</KbListPrimaryCard>
	));

	return (
		<Stack gap="sm">
			<SimpleGrid cols={{base: 1, sm: 2, md: 3, xl: 4}} spacing="sm">
				{skeletonCards}
			</SimpleGrid>
		</Stack>
	);
};

export default UserRolesListLoading;
