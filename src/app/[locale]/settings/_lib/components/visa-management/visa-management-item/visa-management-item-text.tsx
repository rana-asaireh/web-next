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
			<Text size="16px" fw={600}>
				{label}
				{!isVertical && ':'}
			</Text>
			<Text size="16px">{value}</Text>
		</Flex>
	);
};

export default VisaManagementItemText;
