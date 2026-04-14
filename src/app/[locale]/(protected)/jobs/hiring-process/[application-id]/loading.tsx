import {Container, Skeleton, Paper, Group, Grid, GridCol} from '@mantine/core';

const ApplicationHiringProcessLoading = (): React.ReactNode => {
	return (
		<Container fluid p={0}>
			<Grid gutter="md">
				{/* Profile Section */}
				<GridCol span={{md: 3}} pe={0}>
					<Paper withBorder p="md" mih="140vh">
						<Skeleton height={300} width="100%" mb="sm" />
						{/* Profile Image */}
						<Skeleton height={30} width="60%" mb="sm" />
						{/* Name */}
						<Skeleton height={20} width="40%" mb="sm" />
						{/* Job Title */}
						<Skeleton height={20} width="60%" mb="md" />
						{/* Reference ID */}
						<Skeleton height={30} width="100%" mb="md" />
						{/* View CV Button */}
						<Skeleton height={20} width="80%" mb="sm" />
						{/* Contact Information */}
						<Skeleton height={20} width="80%" mb="sm" />
						{/* Email */}
						<Skeleton height={20} width="80%" mb="sm" />
						{/* Phone */}
						<Skeleton height={20} width="80%" mb="sm" />
						{/* Social Links */}
						<Skeleton height={20} width="80%" mb="sm" />
						{/* Registration Date */}
						<Skeleton height={30} width="100%" mb="md" />
						<Skeleton height={20} width="80%" mb="sm" />
						<Skeleton height={20} width="80%" mb="sm" />
						<Skeleton height={20} width="80%" mb="sm" />
						<Skeleton height={30} width="100%" mb="md" />
						<Skeleton height={20} width="80%" mb="sm" />
						<Skeleton height={20} width="80%" mb="sm" />
						<Skeleton height={20} width="80%" mb="sm" />
						<Skeleton height={30} width="100%" mb="md" />
						<Skeleton height={20} width="80%" mb="sm" />
						<Skeleton height={20} width="80%" mb="sm" />
						<Skeleton height={20} width="80%" mb="sm" />
					</Paper>
				</GridCol>

				{/* Interview Process Section */}
				<GridCol span={{md: 9}}>
					<Paper withBorder p="md" mb="sm" mih="140vh">
						<Skeleton height={30} width="50%" mb="sm" />
						{/* Hiring Process Title */}
						<Group mb="md">
							<Skeleton height={30} width="30%" />
							<Skeleton height={30} width="30%" />
							<Skeleton height={30} width="30%" />
						</Group>
						<Skeleton height={30} width="100%" mb="sm" />
						<Skeleton height={30} width="100%" mb="sm" />
						<Skeleton height={30} width="30%" mb="sm" />
						<Skeleton height={30} width="30%" mb="sm" />
						<Skeleton height={30} width="100%" mb="sm" />
						<Skeleton height={30} width="100%" mb="sm" />
						<Skeleton height={30} width="100%" mb="sm" />
						<Skeleton height={30} width="50%" mb="sm" />
						<Skeleton height={30} width="50%" mb="sm" />
						<Skeleton height={30} width="100%" mb="sm" />
						<Skeleton height={30} width="100%" mb="sm" />
						<Skeleton height={30} width="100%" mb="sm" />
						<Skeleton height={30} width="40%" mb="sm" />
						<Skeleton height={30} width="100%" mb="sm" />
						<Skeleton height={30} width="60%" mb="sm" />
						<Skeleton height={30} width="100%" mb="sm" />
						<Skeleton height={30} width="100%" mb="sm" />
						<Skeleton height={30} width="100%" mb="sm" />
						<Skeleton height={30} width="60%" mb="sm" />
						<Skeleton height={30} width="60%" mb="sm" />
						<Skeleton height={30} width="60%" mb="sm" />
						<Group mb="md" mt={100}>
							<Skeleton height={40} width="30%" />
							<Skeleton height={40} width="30%" />
							<Skeleton height={40} width="30%" />
						</Group>
					</Paper>
				</GridCol>
			</Grid>
		</Container>
	);
};

export default ApplicationHiringProcessLoading;
