import {Card, Group, Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import {ReactNode} from 'react';

const JbTagLabel = ({
	label,
	icon
}: {
	label: string;
	icon: ReactNode;
}): React.ReactNode => {
	return (
		<Card
			className="primary-color-light fit-content-width"
			bg={LAYOUT_COLORS.LIGHT_COLOR_INFO_BG}
			p="sm"
			shadow="0"
		>
			<Group gap="0">
				{icon}
				<Text size="sm">{label}</Text>
			</Group>
		</Card>
	);
};

export default JbTagLabel;
