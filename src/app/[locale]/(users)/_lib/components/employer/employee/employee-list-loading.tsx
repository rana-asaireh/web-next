import React from 'react';
import {Skeleton, Group, Stack, Card, Grid, GridCol, Flex} from '@mantine/core';

const EmployeeListLoading = (): React.ReactNode => {
	return (
		<Group align="flex-start" gap="lg">
			<Grid ps="sm">
				{[...Array(8)].map((_, index) => (
					<GridCol key={index} span={{lg: 6}}>
						<Card shadow="sm" radius="md" padding="md" withBorder>
							<Flex justify="space-between">
								<Group align="start">
									<Group>
										<Skeleton
											height={80}
											width={80}
											radius="md"
										/>
										<Stack gap="xs">
											<Skeleton
												height={15}
												width={140}
												radius="sm"
											/>
											<Skeleton
												height={12}
												width={100}
												radius="sm"
											/>
											<Skeleton
												height={12}
												width={180}
												radius="sm"
											/>
											<Skeleton
												height={12}
												width={160}
												radius="sm"
											/>
										</Stack>
									</Group>
								</Group>
								<Stack gap="sm" align="flex-end">
									<Skeleton
										height={30}
										width={50}
										radius="sm"
									/>
									<Group>
										<Skeleton
											height={30}
											width={30}
											radius="sm"
										/>
										<Skeleton
											height={30}
											width={30}
											radius="sm"
										/>
										<Skeleton
											height={30}
											width={30}
											radius="sm"
										/>
									</Group>
								</Stack>
							</Flex>
						</Card>
					</GridCol>
				))}
			</Grid>
		</Group>
	);
};

export default EmployeeListLoading;
