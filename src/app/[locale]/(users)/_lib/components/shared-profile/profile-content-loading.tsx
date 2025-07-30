import React from 'react';
import {Card, Box, Stack, Skeleton, Group, Flex} from '@mantine/core';
import {useScreen} from '@bloovo/web-core/hooks';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import classes from '@users/_lib/styles/profile-header.module.css';

const ProfileContentLoading = (): React.ReactNode => {
	const {isMediumScreen} = useScreen();

	return (
		<Stack>
			<Card p={0}>
				<Skeleton
					height={isMediumScreen ? 120 : 275}
					className={classes.cardWithCustomRadius}
				/>
			</Card>
			<Box pos="relative">
				<Skeleton
					height={170}
					width={170}
					radius="50%"
					pos="absolute"
					left="50%"
					bottom={-80}
					style={{
						transform: 'translateX(-50%)'
					}}
				/>
			</Box>
			<Stack align="center" gap="xs" mt={{base: 50, sm: 90}}>
				<Skeleton height={32} width={180} />
				<Skeleton height={20} width={120} />
				<Skeleton height={20} width={160} />
				<Skeleton height={20} width={100} />
			</Stack>
			<Group gap="sm" justify="center" mt="lg" mb="xl">
				{[...Array(4)].map((_, i) => (
					<Skeleton key={i} height={36} width={36} radius="xl" />
				))}
			</Group>
			<Flex mt={{base: 30, sm: 40}} px="md" justify="center" gap="md">
				{Array.from({length: 2}).map((_, i) => (
					<Card
						key={i}
						withBorder
						w={220}
						h={150}
						bg={LAYOUT_COLORS.GRAY_1}
						radius="xl"
					>
						<Stack
							align="center"
							justify="center"
							h="100%"
							w="100%"
						>
							<Skeleton height={36} width={36} />
							<Skeleton mt="md" height={20} width={80} />
						</Stack>
					</Card>
				))}
			</Flex>
		</Stack>
	);
};

export default ProfileContentLoading;
