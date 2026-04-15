import {ReactNode} from 'react';
import {Flex, Stack, SimpleGrid, Divider, Skeleton} from '@mantine/core';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';

/**
 * Loading component for AgencyEmployeeList
 * Renders a grid of skeleton cards matching the actual list layout
 */
const AgencyEmployeeListLoading = ({numberOfCards = 6}: {numberOfCards?: number}): ReactNode => {
	return (
		<SimpleGrid mt="md" cols={{base: 1, lg: 2}} spacing="sm">
			{Array.from({length: numberOfCards}).map((_, index) => (
				<KbListPrimaryCard key={`loading-${index}`}>
					<Stack gap="md">
						{/* Header: Employee name with action buttons */}
						<Flex justify="space-between" align="center" gap="sm">
							<Skeleton height={20} width="60%" radius="sm" />
							<Flex gap="xs">
								<Skeleton height={32} width={32} radius="sm" />
								<Skeleton height={32} width={32} radius="sm" />
							</Flex>
						</Flex>

						<Divider />

						{/* Info Section: Email, Phone, Last Active */}
						<Stack gap="xs">
							<Skeleton height={14} width="50%" radius="sm" />
							<Skeleton height={14} width="40%" radius="sm" />
							<Skeleton height={14} width="60%" radius="sm" />
						</Stack>
					</Stack>
				</KbListPrimaryCard>
			))}
		</SimpleGrid>
	);
};

export default AgencyEmployeeListLoading;
