import React from 'react';
import {Group, Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';

const JbPrimaryFilterLabel = ({
	label,
	subLabel
}: {
	label: string;
	subLabel?: string;
}): React.ReactNode => {
	return (
		<Group gap="xs">
			<Text c={LAYOUT_COLORS.SUB_HEADING}>{label}</Text>
			{subLabel && (
				<Text c="var(--mantine-primary-color-filled)">{subLabel}</Text>
			)}
		</Group>
	);
};

export default JbPrimaryFilterLabel;
