import React from 'react';
import {Progress, Stack, Group} from '@mantine/core';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import {IJbProgressProps} from '@core/ui/components/jb-progress/models/jb-progress.interface';
import {getProgressLevelsCount} from '@/core/utils/progress';
import ProgressLabel from '@core/ui/components/jb-progress/jb-progress-label';
import {useTranslations} from 'next-intl';
import {Level} from './models/jb-progress.type';

const defaultMaxProgressLevels = 3;
const JbProgress: React.FC<IJbProgressProps> = ({
	level,
	label,
	ProgressLevelsCount = defaultMaxProgressLevels
}) => {
	const t = useTranslations('core');
	const {getProgressPercentagesByLevel} = getProgressLevelsCount(
		level,
		ProgressLevelsCount
	);

	return (
		<Stack gap="sm" h="100%" w="100%">
			<ProgressLabel label={label} level={t(level) as Level} />
			<Group grow gap="xs" mt="auto">
				{getProgressPercentagesByLevel.map((level, index) => (
					<Progress
						key={index}
						value={level}
						color={LAYOUT_COLORS.INFO_HEADING}
						bg={LAYOUT_COLORS.LIGHT_COLOR_INFO_BG}
						size="sm"
						aria-label={`progressLevel ${index + 1}`}
					/>
				))}
			</Group>
		</Stack>
	);
};

export default JbProgress;
