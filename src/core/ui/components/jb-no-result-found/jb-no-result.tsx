import {Flex, Text} from '@mantine/core';
import {IconListDetails} from '@tabler/icons-react';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';

const JbNoResult = ({label}: {label?: string}): React.ReactNode => {
	return (
		<Flex
			h="100%"
			direction="column"
			justify="center"
			align="center"
			gap="md"
		>
			<IconListDetails
				color="var(--mantine-color-info-2)"
				stroke={1}
				size={48}
			/>
			<Text c={LAYOUT_COLORS.SUB_HEADING}>{label}</Text>
		</Flex>
	);
};

export default JbNoResult;
