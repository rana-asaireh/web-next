import {Card, Skeleton, Stack, Group, Grid, GridCol, Flex} from '@mantine/core';
import {ReactNode} from 'react';

const EmployeeRolesLoading = (): ReactNode => {
	return (
		<Stack>
			<Skeleton height={15} width={60} radius="sm" />
			<Grid gutter="md">
				{[...Array(2)].map((_, index) => (
					<GridCol key={index} span={{base: 12, sm: 6, md: 4}}>
						<Card
							h={150}
							shadow="sm"
							radius="md"
							padding="md"
							withBorder
						>
							<Flex>
								<Skeleton height={20} width={20} radius="sm" />
								<Group ms="xl" h={100} align="center">
									<Skeleton
										height={15}
										width={100}
										radius="sm"
									/>
								</Group>
							</Flex>
						</Card>
					</GridCol>
				))}
			</Grid>
		</Stack>
	);
};

export default EmployeeRolesLoading;
