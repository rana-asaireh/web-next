import {Grid, Skeleton, Container, Paper, GridCol} from '@mantine/core';

const EmployerProfileLoading = (): React.ReactNode => {
	return (
		<Container fluid px={0}>
			<Grid gutter="md">
				{/* Logo and Company Information */}
				<GridCol span={{md: 8}}>
					<Paper withBorder p="md" h="100%">
						<Grid>
							<GridCol span={2}>
								<Skeleton height={100} width={100} />
							</GridCol>
							{/* Cover Image */}
							<GridCol span={10}>
								<Skeleton height={200} />
							</GridCol>
						</Grid>
					</Paper>
				</GridCol>

				{/* Contact Details and Location */}
				<GridCol span={{md: 4}}>
					<Paper withBorder p="md">
						<Skeleton height={300} />
					</Paper>
				</GridCol>

				{/* Company Details */}
				<GridCol span={12}>
					<Paper withBorder p="md">
						<Grid>
							<GridCol span={4}>
								<Skeleton height={20} mb="sm" />
								<Skeleton height={20} mb="sm" />
								<Skeleton height={20} mb="sm" />
							</GridCol>
							<GridCol span={4}>
								<Skeleton height={20} mb="sm" />
								<Skeleton height={20} mb="sm" />
								<Skeleton height={20} mb="sm" />
							</GridCol>
							<GridCol span={4}>
								<Skeleton height={20} mb="sm" />
								<Skeleton height={20} mb="sm" />
								<Skeleton height={20} mb="sm" />
							</GridCol>
						</Grid>
					</Paper>
				</GridCol>

				{/* About Our Company */}
				<GridCol span={12}>
					<Paper withBorder p="md">
						<Skeleton height={20} mb="sm" />
						<Skeleton height={20} mb="sm" />
						<Skeleton height={20} mb="sm" />
						<Skeleton height={20} mb="sm" />
						<Skeleton height={20} width="80%" />
					</Paper>
				</GridCol>
			</Grid>
		</Container>
	);
};

export default EmployerProfileLoading;
