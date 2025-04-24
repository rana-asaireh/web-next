import {ITranslateFunction} from '@core/models/translation.interface';
import {IJbButton} from '@core/ui/components/jb-button/models/jb-button.interface';
import {IconAdjustmentsHorizontal} from '@tabler/icons-react';
import React from 'react';
import {Text, ThemeIcon} from '@mantine/core';
import {infoColorsArray} from '@core/ui/theme/constants';

const filterCounterIcon = ({count}: {count: number}): React.ReactElement => {
	return (
		<ThemeIcon
			c={infoColorsArray[6]}
			bg="white"
			radius="lg"
			size={20}
			variant="filled"
		>
			<Text size="xs">{count}</Text>
		</ThemeIcon>
	);
};

export const getDrawerFilterButtonSchema = ({
	t,
	count
}: {
	t: ITranslateFunction;
	count: number;
}): IJbButton => {
	return {
		label: t('filter'),
		fullWidth: false,
		leftSection: <IconAdjustmentsHorizontal size={20} />,
		rightSection: !!count && filterCounterIcon({count})
	};
};
