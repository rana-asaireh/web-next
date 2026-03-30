'use client';

import React from 'react';
import {CardSection, Divider, Flex, SimpleGrid, Skeleton} from '@mantine/core';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';

const FoldersSkeleton = (): React.ReactElement => {
	return (
		<SimpleGrid cols={{base: 1, sm: 2, md: 3, lg: 4}} spacing="sm">
			{Array.from({length: 12}).map((_, index) => (
				<KbListPrimaryCard key={index}>
					<Flex direction="column" gap="sm" mb="sm">
						<Flex justify="space-between" align="flex-start" mb="sm">
							<Flex w={50} align="flex-start">
								<Skeleton height={50} width={50} radius="md" />
							</Flex>
							<Flex gap={4}>
								<Skeleton height={32} width={34} radius="sm" />
								<Skeleton height={32} width={34} radius="sm" />
							</Flex>
						</Flex>
						<Skeleton height="1em" width="60%" radius="sm" lh={1} />
					</Flex>
					<CardSection inheritPadding={false}>
						<Divider color="gray.3" mb="sm" mt="sm" />
					</CardSection>
					<Flex direction="column" gap="xs" style={{cursor: 'default'}} mt="sm">
						<Skeleton height="1em" width="40%" radius="sm" lh={1} />
						<Skeleton height="1em" width="80%" radius="sm" lh={1} />
						<Skeleton height="1em" width="45%" radius="sm" mt="xs" lh={1} />
						<Skeleton height="1em" width="80%" radius="sm" lh={1} />
					</Flex>
				</KbListPrimaryCard>
			))}
		</SimpleGrid>
	);
};

export default FoldersSkeleton;
