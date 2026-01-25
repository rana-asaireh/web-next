import {Grid, Skeleton, Stack} from '@mantine/core';
import {ReactNode} from 'react';

const SkeletonInput = ({
	span
}: {
	span?: number | {base: number; md: number};
}): ReactNode => (
	<Grid.Col span={span}>
		<Stack gap="xs">
			<Skeleton height={16} width="40%" radius="sm" />
			<Skeleton height={40} radius="sm" />
		</Stack>
	</Grid.Col>
);

export const AdminUserFormSkeleton = (): ReactNode => (
	<Grid>
		<SkeletonInput span={{base: 12, md: 6}} />
		<SkeletonInput span={{base: 12, md: 6}} />
		<SkeletonInput span={12} />
		<SkeletonInput span={12} />
		<SkeletonInput span={12} />
		<SkeletonInput span={12} />
		<SkeletonInput span={12} />
		<SkeletonInput span={12} />
	</Grid>
);
