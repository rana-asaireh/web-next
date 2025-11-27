import {Flex, Group, SimpleGrid, Skeleton, Stack} from '@mantine/core';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';

const GrantedUsersSkeleton = (): React.ReactNode => {
	return (
		<SimpleGrid cols={{base: 1, lg: 2}} spacing="sm">
			{[...Array(10)].map((_, index) => (
				<KbListPrimaryCard key={index}>
					<Stack gap="md">
						<Flex justify="space-between">
							<Group wrap="nowrap" gap="sm">
								<Skeleton height={70} width={70} radius="md" />
								<Stack gap={4}>
									<Skeleton
										height={20}
										width={180}
										radius="sm"
									/>
									<Skeleton
										height={16}
										width={150}
										radius="sm"
									/>
									<Skeleton
										height={16}
										width={200}
										radius="sm"
									/>
									<Skeleton
										height={16}
										width={180}
										radius="sm"
									/>
								</Stack>
							</Group>
							<Skeleton height={40} width={40} radius="md" />
						</Flex>

						<Stack gap={4}>
							<Skeleton height={18} width={120} radius="sm" />
							<Group gap="xs" wrap="wrap">
								<Skeleton height={24} width={100} radius="xl" />
								<Skeleton height={24} width={120} radius="xl" />
								<Skeleton height={24} width={90} radius="xl" />
							</Group>
						</Stack>

						<Stack gap={4}>
							<Skeleton height={18} width={140} radius="sm" />
							<Group gap="xs" wrap="wrap">
								<Skeleton height={24} width={110} radius="xl" />
								<Skeleton height={24} width={130} radius="xl" />
							</Group>
						</Stack>

						<Stack gap={4}>
							<Skeleton height={18} width={100} radius="sm" />
							<Skeleton height={24} width={150} radius="xl" />
						</Stack>

						<Stack gap={4}>
							<Skeleton height={18} width={130} radius="sm" />
							<Group gap="xs" wrap="wrap">
								<Skeleton height={24} width={100} radius="xl" />
								<Skeleton height={24} width={115} radius="xl" />
							</Group>
						</Stack>

						<Stack gap={4}>
							<Skeleton height={18} width={120} radius="sm" />
							<Group gap="md">
								<Skeleton height={18} width={100} radius="sm" />
								<Skeleton height={18} width={100} radius="sm" />
							</Group>
						</Stack>
					</Stack>
				</KbListPrimaryCard>
			))}
		</SimpleGrid>
	);
};

export default GrantedUsersSkeleton;
