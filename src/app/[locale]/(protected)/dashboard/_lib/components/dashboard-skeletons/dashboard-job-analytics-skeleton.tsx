import {Grid, Skeleton, Stack} from '@mantine/core';

const DashboardJobAnalyticsSkeleton = (): React.ReactNode => {
	return (
		<Stack gap="xl">
			<Skeleton h={30} w={200} />
			<Grid>
				<Grid.Col span={{md: 6, lg: 4}}>
					<Skeleton h={200} radius="md" />
				</Grid.Col>
				<Grid.Col span={{md: 6, lg: 4}}>
					<Skeleton h={200} radius="md" />
				</Grid.Col>
				<Grid.Col span={{md: 6, lg: 4}}>
					<Skeleton h={200} radius="md" />
				</Grid.Col>
			</Grid>
			<Skeleton h={30} w={200} />
			<Skeleton h={400} radius="md" />
			<Skeleton h={30} w={200} />
			<Grid>
				<Grid.Col span={{md: 6}}>
					<Skeleton h={400} radius="md" />
				</Grid.Col>
				<Grid.Col span={{md: 6}}>
					<Skeleton h={400} radius="md" />
				</Grid.Col>
			</Grid>
		</Stack>
	);
};

export default DashboardJobAnalyticsSkeleton;
