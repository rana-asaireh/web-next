import {Card, GridCol, Grid, Group, Skeleton} from '@mantine/core';

const AllPartnersLoading = (): React.ReactNode => {
	return (
		<Grid gutter="sm">
			{[...Array(20)].map((_, index) => (
				<GridCol span={{lg: 6}} key={index}>
					<Card withBorder p="md">
						<Group wrap="nowrap">
							<Skeleton height={40} width={40} radius="sm" />
							<Skeleton height={8} width={150} radius="xl" />
						</Group>
					</Card>
				</GridCol>
			))}
		</Grid>
	);
};
export default AllPartnersLoading;
