import {Grid, Skeleton, Container, Paper, Group, GridCol} from '@mantine/core';

const CandidateSearchListLoading = (): React.ReactNode => {
	return (
		<Container fluid p={0} mx={0}>
			<Grid>
				{[...Array(6)].map((_, index) => (
					<GridCol span={12} key={index}>
						<Paper withBorder p="md" mb="sm">
							<Group>
								<Skeleton
									height={100}
									width={100}
									radius="md"
								/>
								<div style={{flex: 1}}>
									<Skeleton height={20} width="30%" mb="sm" />
									<Skeleton height={15} width="60%" mb="sm" />
									<Skeleton height={15} width="50%" mb="md" />
									<Skeleton height={10} width="30%" mb="sm" />
									<Skeleton height={10} width="50%" mb="sm" />
								</div>
							</Group>
							<Group mt="md">
								<Skeleton height={15} width="20%" mb="sm" />
								<Skeleton height={15} width="20%" mb="sm" />
								<Skeleton height={15} width="20%" mb="sm" />
							</Group>
							<Skeleton height={20} width="60%" mb="md" />
							<Group>
								<Skeleton height={15} width="25%" mb="sm" />
								<Skeleton height={15} width="25%" mb="sm" />
								<Skeleton height={15} width="25%" mb="sm" />
								<Skeleton height={15} width="25%" mb="sm" />
							</Group>
						</Paper>
					</GridCol>
				))}
			</Grid>
		</Container>
	);
};

export default CandidateSearchListLoading;
