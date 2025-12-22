import {FC} from 'react';
import {IconUser, IconUserScreen, IconUserQuestion, IconUserPlus} from '@tabler/icons-react';
import {JobVacancyRequisitionStructureType} from '@settings/_lib/models/job-vacancy-requisition.type';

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
	jobVacancyRequisitionType: JobVacancyRequisitionStructureType;
	translationKey: string;
}[] = [
	{
		jobVacancyRequisitionType: 'org',
		translationKey: 'org_structure_based'
	},
	{
		jobVacancyRequisitionType: 'fixed',
		translationKey: 'fixed_based'
	}
];
export const MAX_SALARY_RANGE_VALUE = 1000000;
export const MIN_SALARY_RANGE_VALUE = 0;
