'use client';

import React, {ReactNode} from 'react';
import {Stack, Skeleton, Group, Text, Flex, SimpleGrid, Box, Divider} from '@mantine/core';
import {useTranslations} from 'next-intl';

const SkeletonSwitchItem = () => (
	<Group gap="sm" align="center">
		<Skeleton height={22} width={42} radius="xl" />
		<Skeleton height={14} width={160} radius="xl" />
	</Group>
);

const SkeletonCategoryCard = ({childCount}: {childCount: number}) => (
	<Box>
		{/* Header */}
		<Flex bg="primary.1" p="md" bdrs="md" mb={childCount > 0 ? 'md' : undefined} h="49.5" align="center">
			<SkeletonSwitchItem />
		</Flex>

		{/* Children grid */}
		{childCount > 0 && (
			<Box px="md">
				<SimpleGrid cols={{base: 1, sm: 2, md: 4}} spacing="sm" verticalSpacing="sm">
					{Array.from({length: childCount}).map((_, index) => (
						<SkeletonSwitchItem key={index} />
					))}
				</SimpleGrid>
			</Box>
		)}

		<Divider my="md" color="misc.2" />
	</Box>
);

export const ScreenVisibilityFormLoading = (): ReactNode => {
	const t = useTranslations('screen_visibility');

	return (
		<Stack>
			<Text size="lg" fw={500}>
				{t('screen_visibility')}
			</Text>
			<Stack gap={0}>
				<SkeletonCategoryCard childCount={0} />
				<SkeletonCategoryCard childCount={4} />
				<SkeletonCategoryCard childCount={8} />
				<SkeletonCategoryCard childCount={12} />

				{/* Submit button */}
				<Skeleton height={36} width={90} radius="md" mt="md" />
			</Stack>
		</Stack>
	);
};
