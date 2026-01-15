'use client';

import React from 'react';
import {Box, CardSection, Divider, Flex, SimpleGrid, Skeleton} from '@mantine/core';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';

const FoldersSkeleton = (): React.ReactElement => {
	return (
		<SimpleGrid cols={{base: 1, sm: 2, md: 3, lg: 4}} spacing="sm">
			{Array.from({length: 12}).map((_, index) => (
				<KbListPrimaryCard key={index}>
					<Flex direction="column" gap="xs" style={{cursor: 'default'}} mb="sm">
						<Flex justify="space-between" align="flex-start">
							<Box w={50} style={{display: 'flex', alignItems: 'flex-start'}}>
								<Skeleton height={50} width={50} radius="md" />
							</Box>
							<Flex gap={4}>
								<Skeleton height={32} width={32} radius="sm" />
								<Skeleton height={32} width={32} radius="sm" />
							</Flex>
						</Flex>
						<Skeleton height="1em" width="60%" radius="sm" style={{lineHeight: 1.2, display: 'block'}} />
					</Flex>
					<CardSection inheritPadding={false}>
						<Divider color="gray.3" mb="sm" mt="sm" />
					</CardSection>
					<Flex direction="column" gap="xs" style={{cursor: 'default'}} mt="sm">
						<Skeleton height="1em" width="40%" radius="sm" style={{lineHeight: 1}} />
						<Skeleton height="1em" width="80%" radius="sm" style={{lineHeight: 1}} />
						<Skeleton height="1em" width="45%" radius="sm" mt="xs" style={{lineHeight: 1}} />
						<Skeleton height="1em" width="80%" radius="sm" style={{lineHeight: 1}} />
					</Flex>
				</KbListPrimaryCard>
			))}
		</SimpleGrid>
	);
};

export default FoldersSkeleton;
