import {Flex, Paper, Text, Tooltip} from '@mantine/core';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';

const JobseekerTagCard = ({label}: {label: string}): React.ReactNode => {
	return (
		<Flex gap="xs">
			<Paper withBorder px="md" py="sm">
				<Tooltip withArrow label={label} className="break-word">
					<Text c={LAYOUT_COLORS.SUB_HEADING} fz="sm" fw="bold">
						{label}
					</Text>
				</Tooltip>
			</Paper>
		</Flex>
	);
};

export default JobseekerTagCard;
