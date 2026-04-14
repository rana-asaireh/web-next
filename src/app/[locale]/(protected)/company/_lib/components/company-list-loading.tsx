import {ReactNode} from 'react';
import {Card, Divider, Flex, Group, Skeleton, Stack, SimpleGrid} from '@mantine/core';

const CompanyListLoading = (): ReactNode => {
	return (
		<SimpleGrid cols={1}>
			{Array.from({length: 10}).map((_, index) => (
				<Card key={index} radius="md" px={0}>
					<Stack>
						{/* Header Skeleton */}
						<Flex justify="space-between" align="center" px="md">
							<Skeleton height={24} width={200} radius="sm" />
							<Group gap="xs">
								<Skeleton width={36} height={36} radius="sm" />
								<Skeleton width={36} height={36} radius="sm" />
							</Group>
						</Flex>

						<Divider />

						{/* Details Skeleton (Location, Sector, Functional Area) */}
						<SimpleGrid cols={1} spacing="sm" px="md">
							{Array.from({length: 3}).map((_, detailIndex) => (
								<Stack key={detailIndex} gap={4}>
									<Skeleton height={14} width={100} radius="sm" />
									<Skeleton height={18} width={180} radius="sm" />
								</Stack>
							))}
						</SimpleGrid>

						{/* Contact Person Details Section Skeleton */}
						<Stack px="md">
							<Skeleton height={20} width={150} radius="sm" />
							<Divider />
							<SimpleGrid cols={{base: 1, sm: 2, md: 4}} spacing="sm">
								{Array.from({length: 4}).map((_, contactIndex) => (
									<Stack key={contactIndex} gap={8}>
										<Skeleton height={12} width={80} radius="sm" />
										<Skeleton height={40} width="100%" radius="sm" />
									</Stack>
								))}
							</SimpleGrid>
						</Stack>
					</Stack>
				</Card>
			))}
		</SimpleGrid>
	);
};

export default CompanyListLoading;
