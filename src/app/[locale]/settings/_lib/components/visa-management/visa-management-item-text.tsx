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
			gap={isVertical ? '0' : 'sm'}
			align={isVertical ? 'flex-start' : 'center'}
			mb={isVertical ? 'xs' : '0'}
		>
			<Text
				size={isVertical ? 'sm' : 'md'}
				fw={500}
				c={LAYOUT_COLORS.HEADING}
			>
				{label}
				{!isVertical && ':'}
			</Text>
			<Text
				size={isVertical ? 'sm' : 'md'}
				c="misc.4"
				className="text-wrap"
			>
				{value}
			</Text>
		</Flex>
	);
};

export default VisaManagementItemText;
