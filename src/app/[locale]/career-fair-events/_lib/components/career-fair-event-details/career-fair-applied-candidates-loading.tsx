import React from 'react';
import {Flex, SimpleGrid, Skeleton} from '@mantine/core';
import {KbListPrimaryCard} from '@bloovo/web-core/ui';

const candidateInfoLines = Array.from({length: 4});
const candidateCardPlaceholders = Array.from({length: 8});

const renderActionSkeleton = () => (
	<>
		<Skeleton w={36} h={36} radius="md" />
		<Skeleton w={110} h={14} radius="sm" />
	</>
);
const CareerFairAppliedCandidatesLoading: React.FC = () => (
	<SimpleGrid cols={{base: 1, lg: 2}} spacing="md">
		{candidateCardPlaceholders.map((_, cardIndex) => (
			<KbListPrimaryCard key={`candidate-card-${cardIndex}`}>
				<Flex gap="md" align="flex-start" direction={{base: 'column', sm: 'row'}}>
					<Flex hiddenFrom="sm" direction="column" justify="center" align="flex-end" gap="sm">
						{renderActionSkeleton()}
					</Flex>
					<Flex gap={8} direction="column" flex={1} miw={0}>
						<Skeleton w="40%" h={18} radius="sm" />
						{candidateInfoLines.map((_, infoIndex) => (
							<Skeleton key={`candidate-info-${cardIndex}-${infoIndex}`} w={'30%'} h={14} radius="sm" />
						))}
					</Flex>
					<Flex visibleFrom="sm" direction="column" justify="center" align="flex-end" gap="sm">
						{renderActionSkeleton()}
					</Flex>
				</Flex>
			</KbListPrimaryCard>
		))}
	</SimpleGrid>
);

export default CareerFairAppliedCandidatesLoading;
