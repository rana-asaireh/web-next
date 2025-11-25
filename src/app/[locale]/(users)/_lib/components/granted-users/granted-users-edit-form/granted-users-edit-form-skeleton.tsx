import React from 'react';
import {Grid, GridCol, Skeleton, Stack} from '@mantine/core';

export const GrantedUsersEditFormSkeleton = (): React.ReactNode => {
	return (
		<Grid gutter="sm" w="100%">
			<GridCol span={12}>
				<Stack gap={4}>
					<Skeleton height={16} width="30%" />
					<Skeleton height={40} radius="md" />
				</Stack>
			</GridCol>

			<GridCol span={12}>
				<Stack gap={4}>
					<Skeleton height={16} width="25%" />
					<Skeleton height={24} width={48} radius="xl" />
				</Stack>
			</GridCol>

			<GridCol span={6}>
				<Stack gap={4}>
					<Skeleton height={16} width="40%" />
					<Skeleton height={40} radius="md" />
				</Stack>
			</GridCol>

			<GridCol span={6}>
				<Stack gap={4}>
					<Skeleton height={16} width="40%" />
					<Skeleton height={40} radius="md" />
				</Stack>
			</GridCol>
		</Grid>
	);
};
