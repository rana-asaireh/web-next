import {Grid, Skeleton, Container, Paper, Group, GridCol} from '@mantine/core';

const JobsListLoading = (): React.ReactNode => {
	return (
		<Container fluid p={0} w="100%">
			<Grid gutter="md">
				<GridCol>
					<Group mb="md">
						<Skeleton height={40} width="30%" />
						<Skeleton height={40} width="15%" />
					</Group>
					<Skeleton height={30} width="15%" mb="sm" />
					<Paper withBorder p="md" mb="sm">
						<Skeleton height={30} width="80%" mb="sm" />
						<Skeleton height={20} width="50%" mb="sm" />
						<Skeleton height={20} width="30%" mb="md" />
						<Group>
							<Skeleton height={40} width="25%" />
							<Skeleton height={40} width="25%" />
							<Skeleton height={40} width="25%" />
							<Skeleton height={40} width="25%" />
						</Group>
					</Paper>
					<Paper withBorder p="md" mb="sm">
						<Skeleton height={30} width="80%" mb="sm" />
						<Skeleton height={20} width="50%" mb="sm" />
						<Skeleton height={20} width="30%" mb="md" />
						<Group>
							<Skeleton height={40} width="25%" />
							<Skeleton height={40} width="25%" />
							<Skeleton height={40} width="25%" />
							<Skeleton height={40} width="25%" />
						</Group>
					</Paper>
					<Paper withBorder p="md" mb="sm">
						<Skeleton height={30} width="80%" mb="sm" />
						<Skeleton height={20} width="50%" mb="sm" />
						<Skeleton height={20} width="30%" mb="md" />
						<Group>
							<Skeleton height={40} width="25%" />
							<Skeleton height={40} width="25%" />
							<Skeleton height={40} width="25%" />
							<Skeleton height={40} width="25%" />
						</Group>
					</Paper>
				</GridCol>
			</Grid>
		</Container>
	);
};

export default JobsListLoading;
