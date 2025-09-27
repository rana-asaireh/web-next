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
			gap="xs"
			align={isVertical ? 'flex-start' : 'center'}
		>
			<Text size="sm" fw={500}>
				{label}
				{!isVertical && ':'}
			</Text>
			<Text size="sm">{value}</Text>
		</Flex>
	);
};

export default VisaManagementItemText;
