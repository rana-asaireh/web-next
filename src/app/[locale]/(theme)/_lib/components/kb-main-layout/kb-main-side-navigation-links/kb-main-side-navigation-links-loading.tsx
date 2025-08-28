import {Box, Skeleton} from '@mantine/core';
import {ReactNode} from 'react';

const KbMainSideNavigationLinksLoading = (): ReactNode => {
	return (
		<Box px="md" py="xs">
			{Array.from({length: 7}).map((_, index) => (
				<Skeleton
					mt="md"
					key={index}
					height={55}
					width={50}
					radius="md"
				/>
			))}
		</Box>
	);
};

export default KbMainSideNavigationLinksLoading;
