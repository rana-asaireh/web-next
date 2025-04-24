import {GridCol, Skeleton} from '@mantine/core';

const LandingJobItemLoading = (): React.ReactNode => {
	return Array.from({length: 3}).map((_, index) => (
		<GridCol span={{lg: 4}} key={index}>
			<Skeleton w="100%" h="200px" />
		</GridCol>
	));
};

export default LandingJobItemLoading;
