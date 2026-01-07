'use client';

import React, {ReactNode} from 'react';
import {Box, Flex, Group, Skeleton, Stack} from '@mantine/core';

const SalaryScaleStructureFormSkeleton = (): ReactNode => {
	return (
		<Stack gap="sm">
			{/* Stepper Tabs Skeleton */}
			<Flex>
				<Group gap="xs">
					{[...Array(3)].map((_, index) => (
						<Skeleton key={index} height={50} width={180} radius="md" />
					))}
				</Group>
			</Flex>

			{/* Counter and Button Section Skeleton */}
			<Flex
				justify="space-between"
				wrap="wrap"
				gap="md"
				bg="linear-gradient(to right, var(--mantine-color-primary-1), white)"
				p="lg"
				style={{borderRadius: 'var(--mantine-radius-lg)'}}
			>
				<Group gap="md">
					<Skeleton height={40} width={40} radius="md" />
					<Skeleton height={40} width={100} radius="md" />
					<Skeleton height={40} width={40} radius="md" />
				</Group>
				<Skeleton height={48} width={150} radius="md" />
			</Flex>

			{/* Levels List Skeleton */}
			<Stack gap="sm">
				{[...Array(3)].map((_, index) => (
					<Box
						key={index}
						p="md"
						style={{
							border: '1px solid var(--mantine-color-gray-3)',
							borderRadius: 'var(--mantine-radius-md)'
						}}
					>
						<Flex justify="space-between" align="center" mb="md">
							<Skeleton height={24} width="30%" radius="sm" />
							<Skeleton height={32} width={32} radius="sm" />
						</Flex>
						<Group gap="md">
							<Skeleton height={40} width="45%" radius="md" />
							<Skeleton height={40} width="45%" radius="md" />
						</Group>
					</Box>
				))}
			</Stack>

			{/* Submit Button Skeleton */}
			<Flex justify="flex-end">
				<Skeleton height={48} width={150} radius="md" />
			</Flex>
		</Stack>
	);
};

export default SalaryScaleStructureFormSkeleton;
