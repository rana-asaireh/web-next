import {Skeleton} from '@mantine/core';

const DashboardActivitiesLoading = (): React.ReactNode => {
	return (
		<>
			{[...Array(3)].map((_, index) => (
				<Skeleton
					key={index}
					height={125}
					width="100%"
					my="md"
					radius="sm"
				/>
			))}
		</>
	);
};

export default DashboardActivitiesLoading;
