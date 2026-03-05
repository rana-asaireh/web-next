import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {Flex, SimpleGrid, Skeleton} from '@mantine/core';

export const SharedJobsCardSkeleton = ({numberOfCards = 10}: {numberOfCards?: number}): React.ReactElement => {
	return (
		<SimpleGrid mt="md" cols={1} spacing="sm">
			{Array.from({length: numberOfCards}).map((_) => (
				<KbListPrimaryCard>
					<SimpleGrid cols={{base: 1, md: 2}}>
						<Flex direction="column" gap="xs">
							{/* Job post number badge */}
							<Skeleton height={32} width={80} radius={4} mb="xs" />

							{/* Title */}
							<Skeleton height={18} width="70%" radius="sm" />

							{/* Organization name */}
							<Skeleton height={16} width="50%" radius="sm" />

							{/* Location */}
							<Skeleton height={14} width="60%" radius="sm" />

							{/* Assigned date */}
							<Skeleton height={14} width="40%" radius="sm" />
						</Flex>

						<Flex gap="md" h="100%" w="100%" direction={{base: 'column', md: 'row'}}>
							{/* CVs uploaded card */}
							<Flex
								align="center"
								justify="center"
								direction="column"
								bg="primary.1"
								p="1rem"
								px="lg"
								style={{borderRadius: 'var(--mantine-radius-lg)'}}
								w="100%"
								h="100%"
								gap="xs"
							>
								<Skeleton height={24} width={40} radius="sm" />
								<Skeleton height={12} width={100} radius="sm" />
							</Flex>

							{/* Number of vacancies card */}
							<Flex
								align="center"
								justify="center"
								direction="column"
								bg="primary.1"
								p="1rem"
								px="lg"
								style={{borderRadius: 'var(--mantine-radius-lg)'}}
								w="100%"
								h="100%"
								gap="xs"
							>
								<Skeleton height={24} width={40} radius="sm" />
								<Skeleton height={12} width={120} radius="sm" />
							</Flex>
						</Flex>
					</SimpleGrid>
				</KbListPrimaryCard>
			))}
		</SimpleGrid>
	);
};
