import React from 'react';
import {Skeleton, Stack, Grid, Box, Card, GridCol} from '@mantine/core';

const OfferLetterSubmitLoading = (): React.ReactNode => {
	return (
		<Card shadow="sm" padding="lg" style={{width: '100%', height: '100%'}}>
			<Box p="md">
				<Skeleton height={30} width="20%" mb="sm" />
				<Grid gutter="lg">
					<GridCol span={4}>
						<Stack gap="xs">
							<Skeleton height={40} />
							{Array(15)
								.fill(null)
								.map((_, index) => (
									<Skeleton key={index} height={40} />
								))}
						</Stack>
					</GridCol>
					<GridCol span={8}>
						<Stack gap="xs">
							<Skeleton height={30} width="40%" />
							<Skeleton height={700} />
							{Array(2)
								.fill(null)
								.map((_, index) => (
									<Skeleton
										key={index}
										height={15}
										width={`${70 + index * 10}%`}
									/>
								))}
						</Stack>
					</GridCol>
				</Grid>
				<Box mt="xl">
					<Skeleton height={40} width="10%" />
				</Box>
			</Box>
		</Card>
	);
};

export default OfferLetterSubmitLoading;
