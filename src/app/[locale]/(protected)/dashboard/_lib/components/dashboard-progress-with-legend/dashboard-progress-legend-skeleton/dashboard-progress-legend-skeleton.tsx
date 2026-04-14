import React, {ReactNode} from 'react';
import {Flex, GridCol, Skeleton} from '@mantine/core';

const DashboardProgressLegendSkeleton = (): ReactNode => {
	return [...Array(4)].map((_, index) => {
		return (
			<GridCol key={index} span={{md: 6, xl: 3}}>
				<Flex gap="xs" wrap="wrap" align="center">
					<Skeleton height="16px" width="16px" radius="0.125rem" />
					<Skeleton height="16px" width="70px" />
				</Flex>
			</GridCol>
		);
	});
};

export default DashboardProgressLegendSkeleton;
