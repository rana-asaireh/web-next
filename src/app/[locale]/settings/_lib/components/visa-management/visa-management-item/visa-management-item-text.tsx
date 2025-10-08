import {Text, Flex} from '@mantine/core';
import React from 'react';

const VisaManagementItemText = ({
	label,
	value,
	isVertical = false
}: {
	label: string;
	value: string;
	isVertical?: boolean;
}): React.ReactNode => {
	return (
		<Flex
			direction={isVertical ? 'column' : 'row'}
			gap="none"
			align={isVertical ? 'flex-start' : 'center'}
		>
			<Text size="md" fw={600} c="misc.4">
				{label}
				{!isVertical && ':'}
			</Text>
			<Text size="md">{value}</Text>
		</Flex>
	);
};

export default VisaManagementItemText;
