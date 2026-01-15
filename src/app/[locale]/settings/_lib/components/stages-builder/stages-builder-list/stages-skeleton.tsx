'use client';

import React from 'react';
import {Box, Flex, Skeleton, Stack} from '@mantine/core';

const StagesSkeleton = (): React.ReactElement => {
	return (
		<Stack gap="xs" mt="sm">
			{Array.from({length: 10}).map((_, index) => (
				<Flex
					key={index}
					align="center"
					gap="sm"
					w="100%"
					bg="white"
					p="md"
					style={{borderRadius: 'var(--mantine-radius-md)'}}
				>
					<Box w={30}>
						<Skeleton height={20} width={20} radius="sm" />
					</Box>
					<Box flex={1}>
						<Flex gap="sm" justify="space-between" align="center">
							<Skeleton height={20} width="40%" radius="sm" />
							<Flex gap={4}>
								<Skeleton height={32} width={32} radius="sm" />
								<Skeleton height={32} width={32} radius="sm" />
							</Flex>
						</Flex>
					</Box>
				</Flex>
			))}
		</Stack>
	);
};

export default StagesSkeleton;
