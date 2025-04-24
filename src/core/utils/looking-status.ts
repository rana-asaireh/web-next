import {IStatusLevels} from '@core/ui/components/jb-looking-status/models/jb-looking-status.interface';
import {LookingStatusLevel} from '@core/ui/components/jb-looking-status/models/jb-looking-status.type';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';

const statusLevelsLabel: {
	[key in LookingStatusLevel]: {statusLevelsBg: string; statusLabel: string};
} = {
	1: {
		statusLevelsBg: LAYOUT_COLORS.DANGER_COLOR,
		statusLabel: 'not_looking_but_open'
	},
	2: {
		statusLevelsBg: LAYOUT_COLORS.DANGER_COLOR,
		statusLabel: 'not_looking_but_open'
	},
	3: {statusLevelsBg: '#F6AB40', statusLabel: 'casually_looking'},
	4: {
		statusLevelsBg: LAYOUT_COLORS.SUCCESS_COLOR,
		statusLabel: 'actively_looking'
	},
	5: {
		statusLevelsBg: LAYOUT_COLORS.SUCCESS_COLOR,
		statusLabel: 'actively_looking'
	}
};

const lookingStatusColors = (
	lookingStatusLevel: LookingStatusLevel
): string[] => {
	return Array(5)
		.fill(LAYOUT_COLORS.LIGHT_COLOR_INFO_BG)
		.fill(
			statusLevelsLabel[lookingStatusLevel].statusLevelsBg,
			0,
			lookingStatusLevel
		);
};

export const getLookingStatusContent = (
	lookingStatusLevel: LookingStatusLevel,
	t: (key: string) => string
): IStatusLevels => {
	const {statusLevelsBg, statusLabel} = statusLevelsLabel[lookingStatusLevel];

	return {
		statusBarBg: lookingStatusColors(lookingStatusLevel),
		statusLabel: t(statusLabel),
		statusLabelColor: statusLevelsBg
	};
};
