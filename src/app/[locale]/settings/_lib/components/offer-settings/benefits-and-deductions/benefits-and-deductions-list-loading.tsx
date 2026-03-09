import React from 'react';
import {Flex, Paper, SimpleGrid, Skeleton, Stack} from '@mantine/core';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';

export const BenefitsAndDeductionsListLoading = (): React.ReactElement => {
	return (
		<Stack gap="md">
			{[...Array(2)].map((_, index) => (
				<KbListPrimaryCard key={index}>
					<Stack gap="md">
						<Flex justify="space-between" align="flex-start" gap="md">
							<Stack gap="md">
								{[...Array(3)].map((_, i) => (
									<Stack gap="xs" key={i}>
										<Skeleton height={16} width={100} />
										<Skeleton height={16} width={150} />
									</Stack>
								))}
							</Stack>
							<Flex gap="xs" align="center">
								<Skeleton w={36} height={36} />
								<Skeleton w={36} height={36} />
								<Skeleton w={36} height={36} />
							</Flex>
						</Flex>

						<Stack gap="sm">
							<Skeleton height={20} width={80} />
							<SimpleGrid cols={{base: 1, md: 2, lg: 3}} spacing="sm">
								<Paper withBorder radius="md" p="sm">
									<Stack gap="xs">
										<Skeleton height={16} width="60%" />
										<Skeleton height={14} width="40%" />
									</Stack>
								</Paper>
							</SimpleGrid>
						</Stack>

						<Stack gap="sm">
							<Skeleton height={20} width={180} />
							<Paper withBorder radius="md" p="md" bg="gray.0">
								<Stack gap="md">
									<Flex gap="md">
										{[...Array(4)].map((_, i) => (
											<Skeleton key={i} height={24} width={80} radius="xl" />
										))}
									</Flex>
									<Paper withBorder radius="md" p="md" bg="white">
										<Stack gap="xs">
											<Skeleton height={16} width="30%" />
											<Skeleton height={14} width="20%" />
										</Stack>
									</Paper>
								</Stack>
							</Paper>
						</Stack>
					</Stack>
				</KbListPrimaryCard>
			))}
		</Stack>
	);
};
