import {Box, Group, Skeleton, SimpleGrid, rem} from '@mantine/core';
import {ReactNode} from 'react';

const HEADER_HEIGHT = 56;
const CARD_HEIGHT = 72;
const AVATAR_SIZE = 40;
const ACTION_ICON_SIZE = 36;

const UserGroupsListLoading = (): ReactNode => {
	return (
		<Box p="md">
			{/* Header Skeleton */}
			<SimpleGrid cols={{base: 1, md: 2}} spacing="md" mb="md">
				{/* Left group */}
				<Group gap="xs" style={{flex: 1, maxWidth: 400}} wrap="nowrap">
					{Array.from({length: 3}).map((_, i) => (
						<Skeleton
							key={i}
							height={HEADER_HEIGHT - 16}
							width={i === 0 ? '80%' : '9%'}
							radius={i === 0 ? 'md' : 'xl'}
						/>
					))}
				</Group>

				{/* Right group */}
				<Group gap="xs" wrap="nowrap" justify="flex-end">
					{Array.from({length: 2}).map((_, i) => (
						<Skeleton
							key={i}
							height={HEADER_HEIGHT - 16}
							width={120}
							radius="md"
						/>
					))}
				</Group>
			</SimpleGrid>

			{/* User Group Cards Skeleton */}
			<SimpleGrid cols={{base: 1, sm: 2}} spacing="sm">
				{Array.from({length: 8}).map((_, idx) => (
					<Group
						key={idx}
						p="md"
						bg="white"
						style={{
							borderRadius: rem(8),
							border: '1px solid #E9ECEF',
							minHeight: CARD_HEIGHT,
							width: '100%',
							justifyContent: 'space-between'
						}}
						wrap="nowrap"
					>
						<Group gap="md" wrap="nowrap">
							<Skeleton
								height={AVATAR_SIZE}
								width={AVATAR_SIZE}
								radius="xl"
							/>
							<Box>
								{Array.from({length: 2}).map((_, i) => (
									<Skeleton
										key={i}
										height={i === 0 ? 16 : 12}
										width={i === 0 ? 120 : 100}
										mb={i === 0 ? 6 : 0}
										radius="sm"
									/>
								))}
							</Box>
						</Group>
						<Group gap="xs" wrap="nowrap">
							{Array.from({length: 2}).map((_, i) => (
								<Skeleton
									key={i}
									height={ACTION_ICON_SIZE}
									width={ACTION_ICON_SIZE}
									radius="md"
								/>
							))}
						</Group>
					</Group>
				))}
			</SimpleGrid>
		</Box>
	);
};

export default UserGroupsListLoading;
