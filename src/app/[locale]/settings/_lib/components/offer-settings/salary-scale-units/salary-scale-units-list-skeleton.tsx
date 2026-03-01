'use client';

import React, {ReactNode} from 'react';
import {Box, Flex, Group, SimpleGrid, Skeleton, Stack} from '@mantine/core';

const SalaryScaleUnitsListSkeleton = (): ReactNode => {
	return (
		<Stack gap="md">
			<Flex
				justify={{base: 'flex-start', md: 'space-between'}}
				align="center"
				wrap="wrap"
				rowGap="sm"
				direction={{base: 'column', md: 'row'}}
			>
				<Group gap="sm" flex={1} w="100%" wrap="nowrap">
					<Skeleton h={41} radius="md" style={{flex: 1}} />
					<Skeleton h={41} w={41} radius="md" />
					<Skeleton h={41} w={41} radius="md" />
				</Group>
				<Flex flex={1} gap="xs" wrap="nowrap" w="100%" justify={{base: 'flex-start', lg: 'flex-end'}}>
					<Skeleton h={41} w={{base: '100%', md: 150}} radius="md" />
				</Flex>
			</Flex>
			<Stack gap="md" w="100%" pb="md">
				<Flex
					justify="space-between"
					align="center"
					bg="white"
					p="md"
					style={{borderRadius: 'var(--mantine-radius-lg)'}}
					direction={{base: 'column', md: 'row'}}
					gap="md"
				>
					<Group gap="xs" w={{base: '100%', md: '90%'}}>
						{[...Array(4)].map((_, index) => (
							<Skeleton key={index} height={50} width={160} radius="md" />
						))}
					</Group>
					<Skeleton height={40} width={40} radius="md" />
				</Flex>
				<Flex justify="space-between" align="center">
					<Skeleton height={24} width={150} radius="sm" />
					<Skeleton height={41} width={140} radius="md" />
				</Flex>
			</Stack>
			<SimpleGrid cols={{base: 1, lg: 2}} spacing="sm">
				{[...Array(6)].map((_, index) => (
					<Box
						key={index}
						p="md"
						bg="white"
						style={{
							border: '1px solid var(--mantine-color-gray-3)',
							borderRadius: 'var(--mantine-radius-md)'
						}}
					>
						<Flex justify="space-between" align="flex-start" mb="sm">
							<Stack gap="xs" style={{flex: 1}}>
								<Skeleton height={20} width="60%" radius="sm" />
								<Skeleton height={14} width="40%" radius="sm" />
							</Stack>
							<Group gap="xs">
								<Skeleton height={32} width={32} radius="sm" />
								<Skeleton height={32} width={32} radius="sm" />
							</Group>
						</Flex>
					</Box>
				))}
			</SimpleGrid>
		</Stack>
	);
};

export default SalaryScaleUnitsListSkeleton;
