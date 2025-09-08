import {Skeleton, Stack} from '@mantine/core';
import {ReactNode} from 'react';

const KbSubNavLinksLoading = ({
	navListLength = 10
}: {
	navListLength?: number;
}): ReactNode => {
	return (
		<Stack mt="md" px="md">
			{Array.from({length: navListLength}).map((_, index) => (
				<Skeleton key={index} height={30} radius="md" />
			))}
		</Stack>
	);
};

export default KbSubNavLinksLoading;
