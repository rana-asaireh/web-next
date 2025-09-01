import {Box, Skeleton} from '@mantine/core';
import {ReactNode} from 'react';

const KbMainSideNavigationLinksLoading = ({
	navListLength = 5
}: {
	navListLength?: number;
}): ReactNode => {
	return (
		<Box px="md" py="xs" bg="white">
			{Array.from({length: navListLength}).map((_, index) => (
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
