import React from 'react';
import {
	Box,
	Center,
	Flex,
	Group,
	Skeleton,
	Stack,
	SimpleGrid
} from '@mantine/core';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {useScreen} from '@bloovo/web-core/hooks';

const UsersListSkeleton = (): React.ReactNode => {
	const {isSmallScreen} = useScreen();

	return (
		<SimpleGrid cols={{base: 1, lg: 2}} spacing="sm">
			{Array.from({length: 10}, (_, index) => (
				<KbListPrimaryCard key={index}>
					<Flex justify="space-between" direction="column" gap="sm">
						<Flex justify="space-between" align="flex-start">
							<Flex
								gap="sm"
								align={{base: 'flex-start', sm: 'center'}}
								direction={{base: 'column', sm: 'row'}}
								{...(isSmallScreen ? {maw: '50%'} : {})}
							>
								<Center
									w={{base: '50px', md: '70px'}}
									h={{base: '50px', md: '70px'}}
									bg="gray.0"
									bdrs="md"
								>
									<Skeleton height={26} width={26} />
								</Center>
								<Box>
									<Skeleton height={18} width={160} mb={6} />
									<Skeleton height={16} width={220} mb={4} />
									<Skeleton height={16} width={200} mb={4} />
									<Skeleton height={16} width={180} />
								</Box>
							</Flex>

							<Group gap="xs" wrap="nowrap">
								<Skeleton height={41} width={41} />
								<Skeleton height={41} width={41} />
							</Group>
						</Flex>

						{/* Roles row */}
						<Box w="100%">
							<Stack gap={4}>
								<Skeleton height={18} width={140} />
								<Flex gap="xs" w="100%" wrap="nowrap">
									<Skeleton h={28} w="25%" />
									<Skeleton h={28} w="25%" />
									<Skeleton h={28} w="25%" />
								</Flex>
							</Stack>
						</Box>

						{/* Org structures row */}
						<Box w="100%">
							<Stack gap={4}>
								<Skeleton height={18} width={180} />
								<Flex gap="xs" w="100%" wrap="nowrap">
									<Skeleton h={28} w="25%" />
									<Skeleton h={28} w="25%" />
									<Skeleton h={28} w="25%" />
								</Flex>
							</Stack>
						</Box>
					</Flex>
				</KbListPrimaryCard>
			))}
		</SimpleGrid>
	);
};

export default UsersListSkeleton;
