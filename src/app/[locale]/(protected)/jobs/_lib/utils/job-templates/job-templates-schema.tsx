import {fontSizeControlItems, INPUT_TYPE, VALIDATION_RULES} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {KbEditor} from '@core-adapter/_lib/components/kb-editor/kb-editor';
import {getLanguagesAndSkillsLevelsOptions} from '@core-adapter/_lib/utils/form.utils';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {ICategory} from '@jobs/_lib/models/stages.interface';
import {getLookupDropdownConfig} from '@settings/_lib/utils/lookups';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';
import {FIXED_ROLES_KEYS} from '@users/_lib/constants/user-roles.constant';
import {IUserData} from '@users/_lib/models/user-data.interface';
import {FunctionComponent} from 'react';

export const getJobTemplateBasicDetailsSchema = ({
	t,
	locale,
	isDefaultLanguage = false,
	activeTab
}: {
	t: ITranslateFunction;
	isDefaultLanguage?: boolean;
	locale: string;
	activeTab: string;
}): InputSchema[] => {
	if (!isDefaultLanguage) {
		return [
			{
				inputType: INPUT_TYPE.TEXT,
				name: `translations.${activeTab}.job_title`,
				label: t('job_title'),
				placeholder: t('enter')
			}
		];
	}

	return [
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'title',
			label: t('template_title'),
			placeholder: t('enter'),
			validations: [{rule: VALIDATION_RULES.REQUIRED}]
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'job_code',
			label: t('job_code'),
			placeholder: t('enter'),
			validations: [{rule: VALIDATION_RULES.REQUIRED}]
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: `translations.${activeTab}.job_title`,
			label: t('job_title'),
			placeholder: t('enter'),
			validations: [{rule: VALIDATION_RULES.REQUIRED}]
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'sector',
			label: t('sector'),
			placeholder: t('select'),
			searchable: true,
			clearable: true,
			...getLookupDropdownConfig({lookupValue: 'sectors', locale})
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'functional_area',
			label: t('functional_area'),
			placeholder: t('select'),
			searchable: true,
			clearable: true,
			...getLookupDropdownConfig({lookupValue: 'functional-areas', locale})
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'minimum_education',
			label: t('minimum_education'),
			placeholder: t('select'),
			searchable: true,
			clearable: true,
			...getLookupDropdownConfig({lookupValue: 'educational-levels', locale})
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'skills',
			label: t('skills'),
			placeholder: t('select'),
			multiselect: true,
			...getLookupDropdownConfig({lookupValue: 'skills', locale})
		}
	];
};

export const getJobTemplateExperienceSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => {
	return [
		{
			name: 'years_of_experience_from',
			inputType: INPUT_TYPE.NUMBER,
			min: 0,
			placeholder: t('from'),
			validations: [
				{
					rule: 'lessThanField',
					message: t('this_value_must_be_less_than', {
						value: ''
					}),
					matchField: 'years_of_experience_to',
					isWithValue: true
				}
			]
		},
		{
			name: 'years_of_experience_to',
			min: 1,
			placeholder: t('to'),
			inputType: INPUT_TYPE.NUMBER,
			validations: [
				{
					rule: 'greaterThanField',
					message: t('this_value_must_be_more_than', {
						value: ''
					}),
					matchField: 'years_of_experience_from',
					isWithValue: true
				}
			]
		}
	];
};

export const getJobTemplateLanguagesInputsSchema = ({
	locale,
	t
}: {
	locale: string;
	t: ITranslateFunction;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.COMPOSITE,
		name: 'languages',
		children: [
			{
				inputType: INPUT_TYPE.DROPDOWN,
				name: 'language',
				label: t('language'),
				placeholder: t('select'),
				...getLookupDropdownConfig({lookupValue: 'languages', locale}),
				validations: [{rule: VALIDATION_RULES.REQUIRED}]
			},
			{
				inputType: INPUT_TYPE.DROPDOWN,
				name: 'level',
				SWRConfig,
				label: t('level'),
				placeholder: t('select'),
				options: () => {
					return getLanguagesAndSkillsLevelsOptions({t});
				},
				validations: [{rule: VALIDATION_RULES.REQUIRED}]
			}
		]
	};
};

export const getJobTemplatesDescriptionAndRequirementsSchema = ({
	t,
	activeTab
}: {
	t: ITranslateFunction;
	activeTab: string;
}): {title: string; schema: InputSchema}[] => {
	return [
		{
			title: t('job_description'),
			schema: {
				name: `translations.${activeTab}.job_description`,
				inputType: INPUT_TYPE.TEXT_EDITOR,
				component: KbEditor as FunctionComponent<{schema: InputSchema}>,
				excludedToolbarItems: [fontSizeControlItems]
			}
		},
		{
			title: t('job_requirements'),
			schema: {
				name: `translations.${activeTab}.job_requirements`,
				inputType: INPUT_TYPE.TEXT_EDITOR,
				component: KbEditor as FunctionComponent<{schema: InputSchema}>,
				excludedToolbarItems: [fontSizeControlItems]
			}
		}
	];
};

export const getJobTemplateOrgStructureSchema = ({locale, t}: {locale: string; t: ITranslateFunction}): InputSchema => {
	return {
		inputType: INPUT_TYPE.DROPDOWN,
		name: 'org_structure',
		label: t('org_structure'),
		SWRConfig,
		placeholder: t('select'),
		dropdownConfig: {
			api: ADMIN_USERS_APIS.GET_ORG_STRUCTURES,
			searchTermKey: 'search'
		},
		options: ({data}) => {
			return (data as ICategory[]).map(({_id, ...category}) => ({
				id: _id,
				value: _id,
				label: getFieldTranslation({field: category, locale})
			}));
		}
	};
};

export const getJobTemplateAdminRoleSchema = ({
	t,
	name,
	role,
	label,
	isRecruiterRole = false
}: {
	t: ITranslateFunction;
	name?: string;
	role: string;
	label?: string;
	isRecruiterRole?: boolean;
}): InputSchema => {
	// FIXED_ROLES_KEYS always contains the role, so find() will not return undefined
	const roleApiName = Object.values(FIXED_ROLES_KEYS).find(({pluralKey}) => pluralKey === role)!.key;

	return {
		inputType: INPUT_TYPE.DROPDOWN,
		name: isRecruiterRole ? 'recruiters' : `${role}.${name}`,
		label: isRecruiterRole ? t('recruiters') : label,
		SWRConfig,
		multiselect: true,
		placeholder: t('select'),
		dropdownConfig: {
			api:
				role === 'approvers'
					? ADMIN_USERS_APIS.GET_USERS
					: `${ADMIN_USERS_APIS.GET_ADMIN_BY_ROLE_KEY({roleKey: roleApiName})}&status=active`,
			searchTermKey: 'name'
		},
		options: ({data}) => {
			return (data as IUserData[]).map(({_id, ...user}) => ({
				id: _id,
				value: _id,
				label: user.full_name
			}));
		}
	};
};
