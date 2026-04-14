'use client';

import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {Box, Divider, Flex, SimpleGrid, Stack, Skeleton} from '@mantine/core';
import {ReactNode} from 'react';

const JobSeekerCoursesLoading = ({numberOfCards = 4}: {numberOfCards?: number}): ReactNode => {
	return (
		<Stack gap="md">
			{Array.from({length: numberOfCards}).map((_, index) => (
				<KbListPrimaryCard key={index}>
					<Stack gap="sm">
						{/* Title */}
						<Skeleton h={20} w={120} radius="sm" />

						<Flex
							justify="space-between"
							align="flex-start"
							gap="sm"
							direction={{base: 'column', sm: 'row'}}
						>
							{/* Left Side Details */}
							<Stack gap="xs">
								<Skeleton h={14} w={150} radius="sm" />
								<Skeleton h={14} w={180} radius="sm" />
								<Skeleton h={14} w={180} radius="sm" />
							</Stack>

							{/* Right Side Info Grid */}
							<SimpleGrid w={{base: '100%', sm: 'auto'}} cols={{base: 2, xl: 4}} spacing="md">
								{Array.from({length: 4}).map((_, i) => (
									<Stack gap="xs" key={i}>
										<Skeleton h={12} w={60} radius="sm" />
										<Skeleton h={48} w={161} radius="lg" />
									</Stack>
								))}
							</SimpleGrid>
						</Flex>

						<Divider my="sm" />

						{/* Button */}
						<Box>
							<Skeleton h={36} w={120} radius="md" />
						</Box>
					</Stack>
				</KbListPrimaryCard>
			))}
		</Stack>
	);
};

export default JobSeekerCoursesLoading;
