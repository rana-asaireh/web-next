import React from 'react';
import {Box, Flex, Grid, Skeleton} from '@mantine/core';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';

export const PermissionsFormSkeleton = (): React.ReactElement => (
	<KbListPrimaryCard>
		<Grid>
			<Grid.Col span={6}>
				<Skeleton height={36} radius="md" />
			</Grid.Col>
			<Grid.Col span={6}>
				<Skeleton height={36} radius="md" />
			</Grid.Col>
		</Grid>

		<Skeleton height={20} width="30%" my="lg" radius="md" />

		<Grid mb="lg">
			{Array.from({length: 4}).map((_, index) => (
				<Grid.Col key={index} span={{base: 12, sm: 6, md: 4, lg: 3}}>
					<Skeleton height={90} radius="md" />
				</Grid.Col>
			))}
		</Grid>

		<Box>
			<Skeleton height={40} radius="md" mb="md" />
			<Grid>
				{Array.from({length: 6}).map((_, index) => (
					<Grid.Col key={index} span={{base: 12, sm: 6, md: 4}}>
						<Skeleton height={20} radius="md" />
					</Grid.Col>
				))}
			</Grid>
		</Box>

		<Flex justify="flex-end" mt="lg">
			<Skeleton height={36} width={100} radius="md" />
		</Flex>
	</KbListPrimaryCard>
);
