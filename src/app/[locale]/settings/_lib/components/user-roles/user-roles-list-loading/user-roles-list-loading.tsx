'use client';

import {
	Center,
	Grid,
	GridCol,
	Group,
	Skeleton,
	Stack,
	CardSection
} from '@mantine/core';
import {KbListPrimaryCard} from '@bloovo/web-core/ui';

const UserRolesListLoading = (): React.ReactNode => {
	const skeletonCards = Array.from({length: 6}, (_, index) => (
		<GridCol key={index} span={{base: 12, sm: 6, md: 4, lg: 4, xl: 3}}>
			<KbListPrimaryCard schema={{h: '250', pos: 'relative'}}>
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
		</GridCol>
	));

	return (
		<Stack gap="sm">
			<Grid>{skeletonCards}</Grid>
		</Stack>
	);
};

export default UserRolesListLoading;
