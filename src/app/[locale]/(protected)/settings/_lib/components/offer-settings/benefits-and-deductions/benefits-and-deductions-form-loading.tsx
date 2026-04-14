import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {Grid, Skeleton, Stack} from '@mantine/core';
import React, {ReactNode} from 'react';

const BenefitsAndDeductionsFormLoading = (): ReactNode => {
	return (
		<Grid>
			<Grid.Col span={{base: 12, xl: 3}}>
				<KbListPrimaryCard>
					<Stack gap="md">
						{[...Array(12)].map((_, index) => (
							<Skeleton key={`loading-${index}`} height={40} />
						))}
					</Stack>
				</KbListPrimaryCard>
			</Grid.Col>
			<Grid.Col span={{base: 12, xl: 9}}>
				<KbListPrimaryCard>
					<Skeleton height={600} />
				</KbListPrimaryCard>
			</Grid.Col>
		</Grid>
	);
};

export default BenefitsAndDeductionsFormLoading;
