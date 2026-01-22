'use client';

import React from 'react';
import {Card, Flex, Skeleton, SimpleGrid, ThemeIcon} from '@mantine/core';

const StagesTemplateSkeleton = (): React.ReactElement => {
	return (
		<SimpleGrid cols={{base: 1, lg: 2}} spacing="sm" mt="sm">
			{Array.from({length: 10}).map((_, index) => (
				<Card key={index} shadow="none" w="100%" withBorder radius="lg" p="md">
					<Flex wrap="nowrap" h="100%" align="center" flex={1} miw={0} gap="sm">
						<ThemeIcon size="lg" variant="light">
							<Skeleton height={20} width={20} radius="sm" />
						</ThemeIcon>
						<Flex gap={0} direction="column" flex={1} miw={0}>
							<Skeleton height={20} width="60%" radius="sm" mb={4} />
							<Skeleton height={16} width="40%" radius="sm" />
						</Flex>
						<Flex>
							<Flex gap="sm" justify="end">
								<Skeleton height={32} width={32} radius="sm" />
								<Skeleton height={32} width={32} radius="sm" />
								<Skeleton height={32} width={32} radius="sm" />
							</Flex>
						</Flex>
					</Flex>
				</Card>
			))}
		</SimpleGrid>
	);
};

export default StagesTemplateSkeleton;
