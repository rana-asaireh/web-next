import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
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
			<Text size="md" fw={600} color={LAYOUT_COLORS.HEADING}>
				{label}
				{!isVertical && ':'}
			</Text>
			<Text size="md" c="misc.4">
				{value}
			</Text>
		</Flex>
	);
};

export default VisaManagementItemText;
