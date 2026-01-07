import {FC} from 'react';
import {IconUser, IconUserScreen, IconUserQuestion, IconUserPlus} from '@tabler/icons-react';
import {RequisitionStructureType} from '@settings/_lib/models/requisition.type';

export const MAX_QUESTION_WEIGHT = 1000;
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

export const REQUISITION_SETTINGS_STRUCTURE_TYPE: {
	requisitionType: RequisitionStructureType;
	translationKey: string;
}[] = [
	{
		requisitionType: 'org',
		translationKey: 'org_structure_based'
	},
	{
		requisitionType: 'fixed',
		translationKey: 'fixed_based'
	}
];

export const LANGUAGES_TABS = [
	{
		value: 'en',
		label: 'English'
	},
	{
		value: 'ar',
		label: 'العربية'
	}
];
