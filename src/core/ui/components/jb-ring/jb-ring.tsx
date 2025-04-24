import React from 'react';
import {RingProgress, Text, Stack, Title} from '@mantine/core';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import {IJbRingProps} from '@core/ui/components/jb-ring/models/jb-ring.interface';

const defaultRingSize = 0;
const JbRing: React.FC<IJbRingProps> = ({
	label,
	value = 0,
	size = defaultRingSize
}) => {
	return (
		<Stack align="center" gap="0">
			<RingProgress
				size={size}
				thickness={4}
				sections={[{value: value, color: LAYOUT_COLORS.INFO_HEADING}]}
				rootColor={LAYOUT_COLORS.LIGHT_COLOR_INFO_BG}
				label={
					<Title order={6} c={LAYOUT_COLORS.HEADING} ta="center">
						{value}%
					</Title>
				}
			/>
			<Text c={LAYOUT_COLORS.SUB_HEADING} ta="center" size="sm">
				{label}
			</Text>
		</Stack>
	);
};

export default JbRing;
