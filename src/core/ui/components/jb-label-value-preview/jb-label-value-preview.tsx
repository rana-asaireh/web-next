import {Stack, Text, Title} from '@mantine/core';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';

const JbLabelValuePreview = ({
	label,
	value,
	children
}: {
	label: string;
	value?: string;
	children?: React.ReactNode;
}): React.ReactNode => {
	return (
		<Stack gap="xs">
			<Title order={6} fz="md" fw={600}>
				{label}
			</Title>
			<Text c={LAYOUT_COLORS.SUB_HEADING} fz="sm">
				{value}
			</Text>
			{children && <>{children}</>}
		</Stack>
	);
};

export default JbLabelValuePreview;
