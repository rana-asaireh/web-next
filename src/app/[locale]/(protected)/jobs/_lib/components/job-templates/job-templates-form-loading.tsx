'use client';

import {KbListPrimaryCard} from '@bloovo/web-core/ui';
import {Stack, SimpleGrid, Skeleton, Box, Flex, Divider} from '@mantine/core';
import React, {ReactNode} from 'react';

const JobTemplatesFormLoading = (): ReactNode => {
	const renderInputSkeleton = () => (
		<Box>
			<Skeleton height={16} width={100} mb={8} radius="xl" />
			<Skeleton height={42} radius="md" />
		</Box>
	);

	return (
		<Stack gap="lg">
			<Flex justify="space-between" align="center">
				<Skeleton height={24} width={200} radius="xl" />
				<Skeleton height={36} width={36} radius="md" />
			</Flex>

			<KbListPrimaryCard schema={{p: 0, shadow: 'none', withBorder: false, bdrs: 'lg'}}>
				<Box p="md">
					<Skeleton height={20} width={150} radius="xl" />
				</Box>
				<Divider />

				<Flex gap="lg" px="md" py="lg">
					<Skeleton height={24} width={60} radius="xl" />
					<Skeleton height={24} width={60} radius="xl" />
				</Flex>

				<Box px="md" pb="md">
					<SimpleGrid cols={{base: 1, md: 2, lg: 1, xl: 3}} spacing="lg" mb="xl">
						{[...Array(7)].map((_, index) => (
							<React.Fragment key={index}>{renderInputSkeleton()}</React.Fragment>
						))}

						<Box>
							<Skeleton height={16} width={140} mb={8} radius="xl" />
							<Flex gap="md">
								<Skeleton height={42} radius="md" content="min" flex={1} />
								<Skeleton height={42} radius="md" content="max" flex={1} />
							</Flex>
						</Box>
					</SimpleGrid>
				</Box>

				<Divider my="sm" />

				<Box p="md">
					<Skeleton height={20} width={180} mb="lg" radius="xl" />
					<SimpleGrid cols={{base: 1, md: 2, lg: 1, xl: 3}} spacing="lg">
						{renderInputSkeleton()}
					</SimpleGrid>
				</Box>
				<Divider my="sm" />
				<Box p="md">
					<Skeleton height={20} width={120} mb="lg" radius="xl" />
					<SimpleGrid cols={{base: 1, md: 2, lg: 3}} spacing="lg">
						{[...Array(6)].map((_, index) => (
							<React.Fragment key={index}>{renderInputSkeleton()}</React.Fragment>
						))}
					</SimpleGrid>
				</Box>
			</KbListPrimaryCard>
		</Stack>
	);
};

export default JobTemplatesFormLoading;
