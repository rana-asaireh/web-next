import {Group, Skeleton} from '@mantine/core';
import React from 'react';

const DashboardBarChartSkeleton = (): React.ReactNode => {
	return (
		<>
			<Skeleton w="100%" h={170} />
			<Group justify="center">
				{Array.from({length: 2}).map((_, index) => (
					<Group gap="sm" key={index}>
						<Skeleton h={16} w={16} radius="xs" />
						<Skeleton h={16} w={120} key={index} />
					</Group>
				))}
			</Group>
		</>
	);
};

export default DashboardBarChartSkeleton;
