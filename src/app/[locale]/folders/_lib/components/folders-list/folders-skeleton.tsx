'use client';

import React from 'react';
import {Box, Divider, Flex, SimpleGrid, Skeleton, Stack} from '@mantine/core';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';

const FoldersSkeleton = (): React.ReactElement => {
	return (
		<SimpleGrid cols={{base: 1, sm: 2, md: 3, lg: 4}} spacing="sm">
			{Array.from({length: 8}).map((_, index) => (
				<KbListPrimaryCard key={index}>
					<Flex direction="column" gap="xs">
						<Flex justify="space-between" align="flex-start">
							<Box>
								<Skeleton height={50} width={65} radius={0} />
							</Box>
							<Flex gap={4}>
								<Skeleton height={32} width={32} radius="sm" />
							</Flex>
						</Flex>

						<Skeleton height={20} width="70%" radius="sm" />

						<Divider color="gray.3" mx={-16} mb="sm" w="calc(100% + 2 * var(--mantine-spacing-md))" />

						<Box fz="sm">
							<Stack gap={4}>
								<Skeleton height={14} width="35%" radius="sm" />
								<Skeleton height={14} width="85%" radius="sm" />
								<Skeleton height={14} width="40%" radius="sm" mt="xs" />
								<Skeleton height={14} width="80%" radius="sm" />
							</Stack>
						</Box>
					</Flex>
				</KbListPrimaryCard>
			))}
		</SimpleGrid>
	);
};

export default FoldersSkeleton;
