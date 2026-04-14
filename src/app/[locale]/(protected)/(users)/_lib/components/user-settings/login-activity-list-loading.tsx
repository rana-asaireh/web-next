'use client';

import React from 'react';
import {Box, Flex, Skeleton, Divider, Stack} from '@mantine/core';

const LoginActivityItemLoading = ({isLast}: {isLast?: boolean}): React.ReactNode => {
	return (
		<Box>
			<Flex justify="space-between" align="center" py="md">
				<Box>
					<Skeleton height={20} width={120} radius="sm" mb={8} />
					<Skeleton height={20} width={150} radius="sm" mb={8} />
					<Skeleton height={16} width={100} radius="sm" mb={8} />
					<Skeleton height={16} width={180} radius="sm" />
				</Box>
				<Box>
					<Skeleton height={40} width={80} radius="sm" />
				</Box>
			</Flex>
			{!isLast && <Divider />}
		</Box>
	);
};

const LoginActivityListLoading = ({numberOfItems = 10}: {numberOfItems?: number}): React.ReactNode => {
	return (
		<Stack>
			{/* Header skeleton*/}
			<Flex justify="space-between" align="center" pt="md" mb="xs">
				<Skeleton height={28} width={150} radius="sm" />
				<Skeleton height={44} width={210} radius="sm" />
			</Flex>
			{/* Items skeleton */}
			<Box>
				{[...Array(numberOfItems)].map((_, index) => (
					<LoginActivityItemLoading key={index} isLast={index === numberOfItems - 1} />
				))}
			</Box>
		</Stack>
	);
};

export default LoginActivityListLoading;
