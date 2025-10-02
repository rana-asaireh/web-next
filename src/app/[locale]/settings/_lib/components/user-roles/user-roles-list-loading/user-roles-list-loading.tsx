'use client';

import {
	Center,
	Group,
	Skeleton,
	Stack,
	CardSection,
	SimpleGrid
} from '@mantine/core';
import {KbListPrimaryCard} from '@bloovo/web-core/ui';

const UserRolesListLoading = (): React.ReactNode => {
	const skeletonCards = Array.from({length: 6}, (_, index) => (
		<KbListPrimaryCard key={index} schema={{h: '250', pos: 'relative'}}>
			<CardSection h="142" mb="24">
				<Center h="100%" w="100%" bg="gray.0">
					<Skeleton height={64} circle />
				</Center>
			</CardSection>
			<Stack align="center" justify="center">
				<Skeleton height={20} width="50%" />
				<Group mt="md">
					<Skeleton height={32} circle />
					<Skeleton height={32} circle />
					<Skeleton height={32} circle />
				</Group>
			</Stack>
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
