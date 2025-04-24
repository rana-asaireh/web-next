import React from 'react';
import {Group, Text, Tooltip} from '@mantine/core';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import {IJbProgressProps} from '@core/ui/components/jb-progress/models/jb-progress.interface';
import {useLineClampBasedOnScreenSize} from '@hooks/use-line-clamp-based-on-screen-size';

const ProgressLabel: React.FC<IJbProgressProps> = ({label, level}) => {
	const lineClamp = useLineClampBasedOnScreenSize({});

	return (
		<Group justify="space-between" wrap="nowrap" align="center">
			<Tooltip label={label}>
				<Text
					c={LAYOUT_COLORS.SUB_HEADING}
					ta="start"
					size="sm"
					lineClamp={lineClamp}
				>
					{label}
				</Text>
			</Tooltip>
			<Text c={LAYOUT_COLORS.SUB_HEADING} ta="end" size="sm">
				{level}
			</Text>
		</Group>
	);
};

export default ProgressLabel;
