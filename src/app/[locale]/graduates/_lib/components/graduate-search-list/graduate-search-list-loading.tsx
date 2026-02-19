import React, {ReactNode} from 'react';
import {Card, Grid, Group, SimpleGrid, Skeleton, Stack} from '@mantine/core';

const GraduateCardLoading = () => {
	return (
		<Card withBorder padding="lg" radius="md">
			<Grid gutter="xl">
				<Grid.Col span={{base: 12, lg: 6}}>
					<Group align="flex-start" wrap="nowrap">
						<Skeleton height={173} width={173} radius="md" />
						<Stack gap="xs" style={{flex: 1}}>
							<Skeleton height={24} width="70%" radius="xl" />
							<Skeleton height={16} width="40%" radius="xl" />
							<Group gap="xs" mt="md">
								<Skeleton height={20} width={80} radius="xl" />
								<Skeleton height={20} width={80} radius="xl" />
							</Group>
						</Stack>
					</Group>
				</Grid.Col>

				<Grid.Col span={{base: 12, lg: 3}}>
					<Stack>
						<Skeleton height={70} radius="md" />
						<Skeleton height={70} radius="md" />
					</Stack>
				</Grid.Col>

				<Grid.Col span={{base: 12, lg: 3}}>
					<Stack>
						<Skeleton height={20} width="80%" radius="xl" />
						<Skeleton height={20} width="60%" radius="xl" />
						<Skeleton height={20} width="70%" radius="xl" />
					</Stack>
				</Grid.Col>
			</Grid>
		</Card>
	);
};

const GraduateSearchListLoading = (): ReactNode => {
	return (
		<SimpleGrid cols={1}>
			{Array.from({length: 10}).map((_, index) => (
				<GraduateCardLoading key={`graduate-search-list-loading-${index}`} />
			))}
		</SimpleGrid>
	);
};

export default GraduateSearchListLoading;
