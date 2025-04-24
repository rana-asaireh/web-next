import {
	Container,
	Grid,
	GridCol,
	Paper,
	Group,
	Skeleton,
	Stack
} from '@mantine/core';

const EmployersListLoading = (): React.ReactNode => {
	return (
		<Container fluid p={0} w="100%">
			<Grid gutter="sm">
				{[...Array(10)].map((_, index) => (
					<GridCol span={{base: 12, md: 6}} key={index}>
						<Paper withBorder radius="md" p="md">
							<Group align="flex-start">
								<Skeleton height={90} width={90} />
								<Stack w="60%">
									<Skeleton height={14} width="50%" />
									<Skeleton height={12} width="30%" />
									<Skeleton height={12} width="20%" />
									<Skeleton height={12} width="30%" />
								</Stack>
								<Stack align="flex-end" w={100}>
									<Skeleton height={20} width={80} />
									<Skeleton height={25} width={80} />
								</Stack>
							</Group>
						</Paper>
					</GridCol>
				))}
			</Grid>
		</Container>
	);
};

export default EmployersListLoading;
