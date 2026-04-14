import {ReactNode} from 'react';
import {Flex, Box, Stack, SimpleGrid, Divider, Skeleton} from '@mantine/core';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';

/**
 * Loading component for AgencyList
 * Renders a grid of skeleton cards matching the actual list layout
 */
const AgencyListLoading = ({numberOfCards = 6}: {numberOfCards?: number}): ReactNode => {
	return (
		<SimpleGrid mt="md" cols={{base: 1, sm: 2}} spacing="sm">
			{Array.from({length: numberOfCards}).map((_, index) => (
				<KbListPrimaryCard key={`loading-${index}`}>
					<Stack gap="md">
						{/* Header: Agency name with action buttons */}
						<Flex justify="space-between" align="center" gap="sm">
							<Skeleton height={20} width="60%" radius="sm" />
							<Flex gap="xs">
								<Skeleton height={32} width={32} radius="sm" />
								<Skeleton height={32} width={32} radius="sm" />
							</Flex>
						</Flex>

						<Divider />

						{/* Info Section: Location, Email, Phone */}
						<Stack gap="xs">
							<Skeleton height={14} width="70%" radius="sm" />
							<Skeleton height={14} width="50%" radius="sm" />
							<Skeleton height={14} width="40%" radius="sm" />
						</Stack>

						{/* Stats Section: Jobs Assigned & Profiles Uploaded */}
						<SimpleGrid cols={2} spacing="sm">
							<Box bg="primary.1" p="md" style={{borderRadius: 'var(--mantine-radius-lg)'}}>
								<Skeleton height={24} width={40} radius="sm" mb="xs" />
								<Skeleton height={14} width="80%" radius="sm" />
							</Box>
							<Box bg="primary.1" p="md" style={{borderRadius: 'var(--mantine-radius-lg)'}}>
								<Skeleton height={24} width={40} radius="sm" mb="xs" />
								<Skeleton height={14} width="80%" radius="sm" />
							</Box>
						</SimpleGrid>
					</Stack>
				</KbListPrimaryCard>
			))}
		</SimpleGrid>
	);
};

export default AgencyListLoading;
