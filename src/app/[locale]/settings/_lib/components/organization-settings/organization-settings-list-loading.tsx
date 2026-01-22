'use client';

import {ReactNode} from 'react';
import {Box, Flex, Group, Skeleton, Stack, SimpleGrid} from '@mantine/core';
import {KbListPrimaryCard} from '@bloovo/web-core/ui';

const OrganizationSettingsListLoading = (): ReactNode => {
	return (
		<SimpleGrid spacing="sm" cols={1}>
			{Array.from({length: 10}).map((_, index) => (
				<KbListPrimaryCard key={index}>
					<Flex direction="column">
						{/* Header */}
						<Flex justify="space-between" align="center" mb="md">
							<Group gap="md" wrap="nowrap">
								{/* Logo */}
								<Skeleton width={80} height={80} radius="sm" />

								{/* Title + subtitle */}
								<Stack gap={6}>
									<Skeleton height={18} width={220} radius="sm" />
									<Skeleton height={14} width={160} radius="sm" />
								</Stack>
							</Group>

							{/* Actions */}
							<Group gap="xs">
								<Skeleton width={36} height={36} radius="sm" />
								<Skeleton width={36} height={36} radius="sm" />
							</Group>
						</Flex>

						{/* Levels / Stepper */}
						<Box p="sm" bg="#f6f7fb" bdrs={8}>
							<Group gap="sm" wrap="nowrap">
								{Array.from({length: 3}).map((_, stepIndex) => (
									<Flex key={stepIndex} align="center" gap="sm" flex={1}>
										<Skeleton width={28} height={28} radius="xl" />
										<Skeleton height={14} width="100%" radius="sm" />
									</Flex>
								))}
							</Group>
						</Box>
					</Flex>
				</KbListPrimaryCard>
			))}
		</SimpleGrid>
	);
};

export default OrganizationSettingsListLoading;
