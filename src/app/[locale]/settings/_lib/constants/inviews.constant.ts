import {ICultureFitResult} from '@settings/_lib/models/inviews.interface';

export enum INVIEWS_LEVEL {
	LOW = 'level_1',
	MID = 'level_2',
	HIGH = 'level_3',
	VERY_HIGH = 'level_4'
}

export const CULTURE_FIT_TRAITS = [
	'competition',
	'attention_for_detail',
	'innovation',
	'outcome_orientation',
	'stability',
	'supportiveness',
	'team_orientation'
];

/**
 * Initial culture-fit preview values.
 */
export const INITIAL_CULTURE_FIT_RESULTS: Record<string, ICultureFitResult> = {
	competition: {value: 58, level: INVIEWS_LEVEL.HIGH},
	attention_for_detail: {value: 35, level: INVIEWS_LEVEL.LOW},
	innovation: {value: 35, level: INVIEWS_LEVEL.LOW},
	outcome_orientation: {value: 35, level: INVIEWS_LEVEL.LOW},
	stability: {value: 58, level: INVIEWS_LEVEL.HIGH},
	supportiveness: {value: 35, level: INVIEWS_LEVEL.LOW},
	team_orientation: {value: 35, level: INVIEWS_LEVEL.LOW}
};

export const TEST_PASS_PERCENTAGE_DEFAULT_VALUE = 70;
export const MILITARY_TRAITS_LEVELS_DEFAULTS = {
	dominance: {
		value: 100,
		weight: 4
	},
	sociability: {
		value: 50,
		weight: 4
	},
	attention_seeking: {
		value: 0,
		weight: 3
	},
	consideration: {
		value: 50,
		weight: 6
	},
	generosity: {
		value: 100,
		weight: 4
	},
	cooperation: {
		value: 100,
		weight: 6
	},
	achievement: {
		value: 100,
		weight: 7
	},
	order: {
		value: 100,
		weight: 5
	},
	self_control: {
		value: 100,
		weight: 6
	},
	responsibility: {
		value: 100,
		weight: 7
	},
	non_delinquency: {
		value: 100,
		weight: 5
	},
	virtue: {
		value: 100,
		weight: 3
	},
	adjustment: {
		value: 50,
		weight: 5
	},
	even_tempered: {
		value: 100,
		weight: 5
	},
	optimism: {
		value: 50,
		weight: 6
	},
	intellectual_efficiency: {
		value: 100,
		weight: 6
	},
	ingenuity: {
		value: 50,
		weight: 3
	},
	curiosity: {
		value: 50,
		weight: 4
	},
	aesthetics: {
		value: 0,
		weight: 3
	},
	tolerance: {
		value: 50,
		weight: 4
	},
	depth: {
		value: 50,
		weight: 4
	}
};

export const INVIEWS_CULTURE_FIT_DEFAULT_VALUE = 35;
export const INVIEWS_PERSONALITY_DEFAULT_VALUE = 50;

export const IS_MILITARY_INVIEWS_TARGET_PROFILE_TYPE = ({
	type
}: {
	type: string;
}): boolean => {
	return type === 'MILITARY';
};

export const IS_PROFESSIONALS_INVIEWS_TARGET_PROFILE_TYPE = ({
	type
}: {
	type: string;
}): boolean => {
	return type === 'PROFESSIONALS';
};
