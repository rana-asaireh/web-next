import {FC} from 'react';
import {
	IconUser,
	IconUserScreen,
	IconUserQuestion,
	IconUserPlus
} from '@tabler/icons-react';
import {ICultureFitResult} from '../models/inviews.interface';

export const COMMON_DROPDOWN_FIELDS = {
	SECTORS: 'sectors',
	FUNCTIONAL_AREAS: 'functional-areas',
	COUNTRIES_AND_CITIES: 'countries-and-cities',
	EDUCATION_LEVELS: 'education-levels',
	EXPERIENCE_LEVEL: 'experience-level',
	GENDERS: 'genders',
	MARITAL_STATUS: 'marital-status',
	VISA_STATUS: 'visa-status',
	SKILLS: 'skills',
	LANGUAGES: 'languages',
	NOTICE_PERIODS: 'notice-periods'
};

export const REMINDERS_ACTIONS_WHEN = {
	BEFORE: 'Before',
	AFTER: 'After'
};

export const ROLE_ICON_MAP: Record<string, FC> = {
	'ri-user-2-fill': IconUser,
	'ri-user-voice-fill': IconUserScreen,
	'ri-user-received-2-fill': IconUserQuestion,
	'ri-user-add-fill': IconUserPlus
};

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
 * Default trait values (Big Five) before any user interaction.
 */
export const DEFAULT_INITIAL_TRAITS: Record<string, number> = {
	agreeableness: 50,
	conscientiousness: 50,
	neuroticism: 50,
	extroversion: 50,
	openness: 50
};

/**
 * Initial culture-fit preview values as shown in the Angular version.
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
