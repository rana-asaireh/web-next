'use client';

import {KbListPrimaryCard} from '@bloovo/web-core/ui';
import {Stack, SimpleGrid, Skeleton, Box, Flex, Divider} from '@mantine/core';
import React, {ReactNode} from 'react';

const CourseFormLoading = (): ReactNode => {
	const renderInputSkeleton = (labelWidth = 100) => (
		<Box>
			<Skeleton height={16} width={labelWidth} mb={8} radius="xl" />
			<Skeleton height={42} radius="md" />
		</Box>
	);

	const renderRadioGroupSkeleton = ({
		titleWidth = 170,
		optionsCount = 2
	}: {
		titleWidth?: number;
		optionsCount?: number;
	}) => (
		<Box>
			<Skeleton height={16} width={titleWidth} mb={12} radius="xl" />
			<Flex gap="lg" wrap="wrap" align="center">
				{Array.from({length: optionsCount}).map((_, i) => (
					<Flex key={i} gap="xs" align="center">
						<Skeleton height={16} width={16} radius="xl" />
						<Skeleton height={14} width={40} radius="xl" />
					</Flex>
				))}
			</Flex>
		</Box>
	);

	return (
		<Stack gap="lg">
			{/* Header */}
			<Flex justify="space-between" align="center">
				<Skeleton height={24} width={200} radius="xl" />
				<Skeleton height={36} width={36} radius="md" />
			</Flex>

			{/* Course form (top card) */}
			<KbListPrimaryCard schema={{p: 0, shadow: 'none', withBorder: false, bdrs: 'lg'}}>
				<Box p="md">
					<Skeleton height={20} width={150} radius="xl" />
				</Box>
				<Divider />

				{/* tabs */}
				<Flex gap="lg" px="md" py="lg">
					<Skeleton height={24} width={60} radius="xl" />
					<Skeleton height={24} width={60} radius="xl" />
					<Skeleton height={24} width={60} radius="xl" />
				</Flex>

				<Box px="md" pb="md">
					<SimpleGrid cols={{base: 1, md: 2, xl: 4}} spacing="lg" mb="xl">
						{Array.from({length: 9}).map((_, index) => (
							<React.Fragment key={index}>{renderInputSkeleton()}</React.Fragment>
						))}
					</SimpleGrid>
				</Box>
			</KbListPrimaryCard>

			{/* Languages */}
			<KbListPrimaryCard schema={{p: 0, shadow: 'none', withBorder: false, bdrs: 'lg'}}>
				<Box p="md">
					<Skeleton height={20} width={120} radius="xl" />
				</Box>
				<Divider />
				<Box p="md">
					<Stack gap="md">
						<Skeleton height={32} width={70} radius="md" />
					</Stack>
				</Box>
			</KbListPrimaryCard>

			{/* Visible to candidates + Internal courses (responsive two cards) */}
			<SimpleGrid cols={{base: 1, md: 2}} spacing="lg">
				<KbListPrimaryCard schema={{p: 0, shadow: 'none', withBorder: false, bdrs: 'lg'}}>
					<Box p="md">{renderRadioGroupSkeleton({titleWidth: 180, optionsCount: 2})}</Box>
				</KbListPrimaryCard>

				<KbListPrimaryCard schema={{p: 0, shadow: 'none', withBorder: false, bdrs: 'lg'}}>
					<Box p="md">{renderRadioGroupSkeleton({titleWidth: 140, optionsCount: 3})}</Box>
				</KbListPrimaryCard>
			</SimpleGrid>

			{/* Application Stages */}
			<KbListPrimaryCard schema={{p: 0, shadow: 'none', withBorder: false, bdrs: 'lg'}}>
				<Box p="md">
					<Skeleton height={20} width={170} radius="xl" />
				</Box>
				<Divider />
				<Box p="md">
					<Stack gap="lg">
						{renderInputSkeleton(120) /* Stage Template */}
						{renderInputSkeleton(190) /* Select the stages you want to use */}
					</Stack>
				</Box>
			</KbListPrimaryCard>
		</Stack>
	);
};

export default CourseFormLoading;
