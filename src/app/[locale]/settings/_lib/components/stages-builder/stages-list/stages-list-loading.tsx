'use client';

import {Divider, Flex, Group, Skeleton, Stack} from '@mantine/core';

const SKELETON_ITEMS_COUNT = 9;
const NAME_WIDTHS = ['18%', '22%', '28%', '14%', '16%', '20%', '30%', '32%', '24%'];

const StagesListLoading = (): React.ReactNode => {
	return (
		<Stack gap={0}>
			{Array.from({length: SKELETON_ITEMS_COUNT}).map((_, index) => (
				<Flex key={index} align="center" bg="#ffffff" bdrs="md" py="sm">
					<Flex align="center" justify="center" gap="sm" mx="lg" w={50}>
						{index >= 2 && <Skeleton width={16} height={16} radius="sm" />}
						<Skeleton width={14} height={16} radius="sm" />
					</Flex>
					<Divider orientation="vertical" me="sm" />
					<Flex align="center" justify="space-between" flex={1} px="sm">
						<Skeleton height={16} width={NAME_WIDTHS[index]} radius="sm" />
						<Group gap="xs">
							<Skeleton width={32} height={32} radius="sm" />
							{index >= 2 && <Skeleton width={32} height={32} radius="sm" />}
						</Group>
					</Flex>
				</Flex>
			))}
		</Stack>
	);
};

export default StagesListLoading;
