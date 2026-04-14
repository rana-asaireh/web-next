'use client';

import {Card, Grid, GridCol, SimpleGrid, Skeleton, Stack} from '@mantine/core';
import {ReactNode} from 'react';

const InviewsTargetProfilePersonalityListSkeleton = (): ReactNode => {
	return (
		<SimpleGrid cols={{base: 1, md: 2}} spacing="lg">
			{Array.from({length: 10}).map((_, index) => (
				<Card key={index} withBorder shadow="sm">
					<Stack gap="sm">
						<Skeleton height={20} width="60%" radius="sm" />
						<Skeleton height={80} radius="sm" />
						<Grid align="center">
							<GridCol>
								<Skeleton height={20} radius="xl" />
							</GridCol>
						</Grid>
					</Stack>
				</Card>
			))}
		</SimpleGrid>
	);
};

export default InviewsTargetProfilePersonalityListSkeleton;
