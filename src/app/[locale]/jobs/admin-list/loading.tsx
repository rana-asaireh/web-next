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

					{[...Array(3)].map((_, index) => (
						<Paper key={index} withBorder p="md" mb="sm">
							<Skeleton height={30} width="80%" mb="sm" />
							<Skeleton height={20} width="50%" mb="sm" />
							<Skeleton height={20} width="30%" mb="md" />
							<Group>
								{[...Array(4)].map((_, btnIndex) => (
									<Skeleton
										key={btnIndex}
										height={40}
										width="25%"
									/>
								))}
							</Group>
						</Paper>
					))}
				</GridCol>
			</Grid>
		</Container>
	);
};

export default JobsListLoading;
