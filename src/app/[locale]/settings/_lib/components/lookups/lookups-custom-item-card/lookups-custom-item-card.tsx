import {Card} from '@mantine/core';
import {ReactNode} from 'react';

const LookupsCustomItemCard = ({
	children
}: {
	children: ReactNode;
}): ReactNode => {
	return (
		<Card radius="lg" h="fit-content" py={0} shadow="sm">
			{children}
		</Card>
	);
};

export default LookupsCustomItemCard;
