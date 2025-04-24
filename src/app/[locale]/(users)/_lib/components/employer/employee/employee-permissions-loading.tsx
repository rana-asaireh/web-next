import {Skeleton, Group, Checkbox, Stack, Grid, GridCol} from '@mantine/core';
import {ReactNode} from 'react';

const EmployeePermissionsLoading = (): ReactNode => {
	return (
		<Stack w="100%">
			{Array.from({length: 7}).map((_, index) => (
				<Grid key={index}>
					<GridCol>
						<Group>
							<Group>
								<Skeleton height={20} width={30} radius="sm" />
								<Skeleton height={20} width={200} radius="sm" />
							</Group>
							<Skeleton height={20} width={30} radius="sm" />
						</Group>
					</GridCol>

					{Array.from({length: 4}).map((_, subIndex) => (
						<GridCol key={subIndex}>
							<Group>
								<Group>
									<Checkbox disabled />
									<Skeleton
										height={30}
										width={360}
										radius="sm"
									/>
								</Group>
								<Skeleton height={30} width={360} radius="sm" />
							</Group>
						</GridCol>
					))}
				</Grid>
			))}
		</Stack>
	);
};

export default EmployeePermissionsLoading;
