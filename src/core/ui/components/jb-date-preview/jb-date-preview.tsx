import {
	Group,
	MantineColor,
	Stack,
	StyleProp,
	Text,
	Title
} from '@mantine/core';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import {useFormatter, useLocale} from 'next-intl';
import {formatDate} from '@/core/utils/time';

const JbDatePreview = ({
	label,
	date,
	time,
	textColor
}: {
	label?: string;
	date: Date;
	time?: Date;
	textColor?: StyleProp<MantineColor>;
}): React.ReactNode => {
	const format = useFormatter();
	const locale = useLocale();
	textColor = textColor ?? LAYOUT_COLORS.SUB_HEADING;

	return (
		<Stack gap="xs">
			{label && (
				<Title order={6} fz="md">
					{label}
				</Title>
			)}
			<Group gap="xs">
				<Text c={textColor} fz="sm">
					{formatDate({dateString: date, locale})}
				</Text>
				{time && (
					<Text c={textColor} fz="sm">
						{'-'}
					</Text>
				)}
				{time && (
					<Text c={textColor} fz="sm">
						{format.dateTime(date, 'minuteSecond')}
					</Text>
				)}
			</Group>
		</Stack>
	);
};

export default JbDatePreview;
