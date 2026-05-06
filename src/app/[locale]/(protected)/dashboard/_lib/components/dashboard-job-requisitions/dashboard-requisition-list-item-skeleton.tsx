import React from 'react';
import {Box, Card, Divider, Flex, Group, ScrollArea, SimpleGrid, Skeleton, Stack} from '@mantine/core';
import {useLocale} from 'next-intl';
import {getStepperArrowClipPath} from '@dashboard/_lib/utils/dashboard-job-requisitions';

const DashboardRequisitionListItemSkeleton = (): React.ReactNode => {
	const locale = useLocale();
	const isRtl = locale === 'ar';

	return (
		<Card p={0}>
			<Stack gap={0}>
				{/* Header Skeleton */}
				<Box p="md" mih={80}>
					<SimpleGrid cols={{base: 1, sm: 2, lg: 4}} spacing="xl">
						<Flex align="center">
							<Skeleton h={20} w="60%" radius="xl" />
						</Flex>
						<Stack gap="xs">
							<Skeleton h={15} w="40%" radius="xl" />
							<Skeleton h={20} w="30%" radius="xl" />
						</Stack>
						<Stack gap="xs">
							<Skeleton h={15} w="40%" radius="xl" />
							<Skeleton h={20} w="50%" radius="xl" />
						</Stack>
						<Stack gap="xs">
							<Skeleton h={15} w="40%" radius="xl" />
							<Skeleton h={20} w="50%" radius="xl" />
						</Stack>
					</SimpleGrid>
				</Box>

				<Divider />

				{/* Stepper List Skeleton */}
				<Box px="md" py="xl">
					<ScrollArea offsetScrollbars scrollbarSize={6} type="always">
						<Group gap={4} wrap="nowrap">
							{[1, 2, 3].map((_, i) => (
								<Skeleton
									key={i}
									h={45}
									w={450}
									radius="sm"
									ms={i === 0 ? 0 : -40}
									style={{
										clipPath: getStepperArrowClipPath({isRtl, index: i}),
										paddingLeft: i === 0 ? undefined : 60
									}}
								/>
							))}
						</Group>
					</ScrollArea>
				</Box>

				<Divider />

				{/* Stats Skeleton */}
				<Box p="md">
					<SimpleGrid cols={{base: 1, md: 2}} spacing="md">
						<Skeleton h={100} radius="md" />
						<Skeleton h={100} radius="md" />
					</SimpleGrid>
				</Box>
			</Stack>
		</Card>
	);
};

export default DashboardRequisitionListItemSkeleton;
