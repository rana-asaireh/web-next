'use client';

import React from 'react';
import {Flex, Group, Skeleton, Stack} from '@mantine/core';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';

/**
 * Loading skeleton for agency applications list
 * Matches the structure of AgencyApplicationsListItem
 */
const AgencyApplicationsListLoading = (): React.ReactNode => {
	return (
		<Stack gap="sm" mt="md">
			{[...Array(10)].map((_, index) => (
				<KbListPrimaryCard key={index}>
					<Flex
						direction={{base: 'column', md: 'row'}}
						gap="md"
						align={{md: 'center'}}
						justify="space-between"
					>
						<Group wrap="nowrap">
							{/* Profile picture skeleton */}
							<Skeleton w={150} h={150} radius="md" />

							<Stack gap="xs">
								{/* Ref ID */}
								<Skeleton h={14} w={120} radius="sm" />
								{/* Application ID */}
								<Skeleton h={14} w={140} radius="sm" />
								{/* Full name */}
								<Skeleton h={16} w={180} radius="sm" />
								{/* Location */}
								<Skeleton h={13} w={200} radius="sm" />
								{/* Uploaded on */}
								<Skeleton h={14} w={160} radius="sm" />
								{/* Uploaded by */}
								<Skeleton h={14} w={150} radius="sm" />
								{/* Registration form name */}
								<Skeleton h={13} w={130} radius="sm" />
								{/* Current stage */}
								<Skeleton h={14} w={170} radius="sm" />
								{/* Rating stars */}
								<Group gap="xs">
									{[...Array(5)].map((_, starIndex) => (
										<Skeleton key={starIndex} h={16} w={16} radius="sm" />
									))}
								</Group>
							</Stack>
						</Group>
					</Flex>
				</KbListPrimaryCard>
			))}
		</Stack>
	);
};

export default AgencyApplicationsListLoading;
