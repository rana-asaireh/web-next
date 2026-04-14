import {Flex, Stack, Skeleton, Divider, Box, SimpleGrid} from '@mantine/core';
import {KbListPrimaryCard} from '@bloovo/web-core/ui';
import React from 'react';

const PublicJobCardLoading = ({layout = 'vertical'}: {layout?: 'vertical' | 'horizontal'}): React.ReactNode => {
	const cols = layout === 'vertical' ? {base: 1, md: 2} : {base: 1};
	const isHorizontal = layout === 'horizontal';

	const singleCard = (
		<KbListPrimaryCard
			schema={{
				shadow: 'sm',
				radius: 'lg',
				withBorder: false,
				px: isHorizontal ? 'md' : 0
			}}
		>
			{isHorizontal ? (
				<Flex align="center" gap="md" justify="space-between" wrap={{base: 'wrap', md: 'nowrap'}}>
					<Flex align="center" gap="md" flex={1}>
						<Skeleton height={110} width={110} radius="sm" />
						<Stack gap={4} flex={1}>
							<Skeleton height={20} width="60%" />
							<Skeleton height={15} width="40%" />
							<Skeleton height={15} width="50%" />
							<Skeleton height={15} width="30%" />
						</Stack>
					</Flex>
					<Flex gap="xl" align="center" mt={{base: 'md', md: 0}}>
						<Flex gap="sm">
							<Skeleton height={40} width={120} radius="md" />
							<Skeleton height={40} width={40} radius="md" />
						</Flex>
					</Flex>
				</Flex>
			) : (
				<Stack gap={0}>
					<Flex justify="space-between" align="flex-start" px="md" mb="md">
						<Stack gap="md" flex={1}>
							<Skeleton height={80} width={80} radius="sm" />
							<Stack gap={4}>
								<Skeleton height={20} width="60%" />
								<Skeleton height={15} width="40%" />
								<Skeleton height={15} width="50%" />
							</Stack>
						</Stack>
						<Stack align="center" gap="xs">
							<Skeleton height={15} width={70} />
						</Stack>
					</Flex>
					<Divider />
					<Box mt="auto" pt="md" px="md">
						<Flex justify="space-between" align="center">
							<Flex gap="sm">
								<Skeleton height={40} width={40} radius="md" />
								<Skeleton height={40} width={120} radius="md" />
							</Flex>
							<Stack gap={4} align="flex-end">
								<Skeleton height={15} width={80} />
								<Skeleton height={20} width={120} />
							</Stack>
						</Flex>
					</Box>
				</Stack>
			)}
		</KbListPrimaryCard>
	);

	return (
		<SimpleGrid cols={cols}>
			{Array.from({length: 10}).map((_, i) => (
				<React.Fragment key={i}>{singleCard}</React.Fragment>
			))}
		</SimpleGrid>
	);
};

export default PublicJobCardLoading;
