import {Flex, Skeleton} from '@mantine/core';
import {Box} from '@mantine/core';
import {ReactNode} from 'react';

const KbMainHeaderLoading = (): ReactNode => (
	<Box>
		<Flex gap="md">
			<Flex w="100%" justify="space-between" align="center" gap="md">
				{/* Language Selector Skeleton */}
				<Skeleton width={100} height={36} radius="md" />

				{/* Notification Bell Skeleton */}
				<Skeleton width={36} height={36} radius="xl" />

				{/* Help Icon Skeleton */}
				<Skeleton width={36} height={36} radius="xl" />

				{/* User Info Skeleton (name and role) */}
				<Flex direction="column" align="flex-end" gap={4}>
					<Skeleton width={120} height={16} radius="sm" />
					<Skeleton width={90} height={12} radius="sm" />
				</Flex>

				{/* Avatar Skeleton */}
				<Skeleton width={36} height={36} radius="xl" />
			</Flex>
		</Flex>
	</Box>
);

export default KbMainHeaderLoading;
