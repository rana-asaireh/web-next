import {fontSizeControlItems, INPUT_TYPE, VALIDATION_RULES} from '@bloovo/web-core/constants';
import {IKbOptionsCallBackParams} from '@bloovo/web-core/inputs';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbOption, InputSchema} from '@bloovo/web-core/ui';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {KbEditor} from '@core-adapter/_lib/components/kb-editor/kb-editor';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {Text} from '@mantine/core';
import {STAGE_TEMPLATES_API_LINKS} from '@settings/_lib/constants/api';
import {buildLookupUrl, getLookupOptions} from '@settings/_lib/utils/lookups';
import dayjs from 'dayjs';
import {FunctionComponent} from 'react';

export const getCourseBasicDetailsSchema = ({
	t,
	locale,
	isDefaultLanguage = false,
	activeTab,
	baseDate
}: {
	t: ITranslateFunction;
	isDefaultLanguage?: boolean;
	locale: string;
	activeTab: string;
	baseDate?: Date;
}): InputSchema[] => {
	const date = baseDate ?? new Date();
	const todayDate = dayjs(date).toDate();
	const tomorrowDate = dayjs(date).add(1, 'day').toDate();

	if (!isDefaultLanguage) {
		return [
			{
				inputType: INPUT_TYPE.TEXT,
				name: `translations.${activeTab}.course_title`,
				label: t('course_title'),
				placeholder: t('enter')
			}
		];
	}

	return [
		{
			inputType: INPUT_TYPE.TEXT,
			name: `translations.${activeTab}.course_title`,
			label: t('course_title'),
			placeholder: t('enter'),
			validations: [{rule: VALIDATION_RULES.REQUIRED}]
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'course_id',
			label: t('course_id'),
			placeholder: t('enter'),
			validations: [{rule: VALIDATION_RULES.REQUIRED}]
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'country',
			label: t('country'),
			placeholder: t('select'),
			validations: [{rule: 'required'}],
			SWRConfig,
			dropdownConfig: {
				api: buildLookupUrl({
					lookupType: 'job_post',
					lookupValue: 'countries',
					queryString: '',
					listOrder: 'job_post:asc'
				})
			},
			options: ({data}: IKbOptionsCallBackParams): IKbOption[] => {
				return getLookupOptions({
					data,
					lookupType: 'job_post',
					locale
				});
			}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'city',
			label: t('city'),
			placeholder: t('select'),
			SWRConfig,
			dropdownConfig: {
				api: buildLookupUrl({
					lookupType: 'job_post',
					lookupValue: 'cities',
					queryString: '',
					listOrder: 'job_post:asc'
				})
			},
			options: ({data}: IKbOptionsCallBackParams): IKbOption[] => {
				return getLookupOptions({
					data,
					lookupType: 'job_post',
					locale
				});
			}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'sector',
			label: t('sector'),
			placeholder: t('select'),
			SWRConfig,
			searchable: true,
			clearable: true,
			options: ({data}: IKbOptionsCallBackParams): IKbOption[] => {
				return getLookupOptions({
					data,
					lookupType: 'job_post',
					locale
				});
			},
			dropdownConfig: {
				api: buildLookupUrl({
					lookupType: 'job_post',
					lookupValue: 'sectors',
					queryString: '',
					listOrder: 'job_post:asc'
				})
			}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'functional_area',
			label: t('functional_area'),
			placeholder: t('select'),
			SWRConfig,
			searchable: true,
			clearable: true,
			options: ({data}: IKbOptionsCallBackParams): IKbOption[] => {
				return getLookupOptions({
					data,
					lookupType: 'job_post',
					locale
				});
			},
			dropdownConfig: {
				api: buildLookupUrl({
					lookupType: 'job_post',
					lookupValue: 'functional-areas',
					queryString: '',
					listOrder: 'job_post:asc'
				})
			}
		},
		{
			name: 'start_date',
			label: t('start_date'),
			placeholder: t('select'),
			inputType: INPUT_TYPE.DATE_PICKER,
			minDate: todayDate,
			validations: [
				{rule: 'required'},
				{
					rule: 'dateEarlierThan',
					message: t('field_must_be_less_than', {
						field: t('start_date'),
						value: ''
					}),
					matchField: 'end_date',
					isWithValue: true
				}
			]
		},
		{
			name: 'end_date',
			label: t('end_date'),
			placeholder: t('select'),
			inputType: INPUT_TYPE.DATE_PICKER,
			minDate: tomorrowDate,
			validations: [
				{
					rule: 'dateLaterThan',
					message: t('field_must_be_more_than', {
						field: t('end_date'),
						value: ''
					}),
					matchField: 'start_date',
					isWithValue: true
				}
			]
		}
	];
};

export const getCourseLanguagesLevelsOptions = ({t}: {t: ITranslateFunction}): IKbOption[] => {
	return [
		{id: 'beginner', value: 'beginner', label: t('beginner')},
		{id: 'intermediate', value: 'intermediate', label: t('intermediate')},
		{id: 'expert', value: 'expert', label: t('expert')}
	];
};

export const getCourseLanguagesInputsSchema = ({locale, t}: {locale: string; t: ITranslateFunction}): InputSchema => {
	return {
		inputType: INPUT_TYPE.COMPOSITE,
		name: 'languages',
		children: [
			{
				inputType: INPUT_TYPE.DROPDOWN,
				name: 'language',
				label: t('language'),
				SWRConfig,
				placeholder: t('select'),
				options: ({data}: IKbOptionsCallBackParams): IKbOption[] => {
					return getLookupOptions({
						data,
						lookupType: 'job_post',
						locale
					});
				},
				dropdownConfig: {
					api: buildLookupUrl({
						lookupType: 'job_post',
						lookupValue: 'languages',
						queryString: '',
						listOrder: 'job_post:asc'
					})
				},
				validations: [{rule: VALIDATION_RULES.REQUIRED}]
			},
			{
				inputType: INPUT_TYPE.DROPDOWN,
				name: 'level',
				SWRConfig,
				label: t('level'),
				placeholder: t('select'),
				options: () => {
					return getCourseLanguagesLevelsOptions({t});
				},
				validations: [{rule: VALIDATION_RULES.REQUIRED}]
			}
		]
	};
};

export const getCourseAccessSettingsSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.RADIO,
			name: 'visible_to_candidates',
			direction: 'row',
			label: <Text fw="500">{t('visible_to_candidates')}</Text>,
			options: [
				{id: 'yes', value: 'yes', label: t('yes')},
				{id: 'no', value: 'no', label: t('no')}
			]
		},
		{
			inputType: INPUT_TYPE.RADIO,
			name: 'internal_courses',
			direction: 'row',
			label: <Text fw="500">{t('internal_courses')}</Text>,
			options: [
				{id: 'yes', value: 'yes', label: t('yes')},
				{id: 'no', value: 'no', label: t('no')},
				{id: 'both', value: 'both', label: t('both')}
			]
		}
	];
};

export const getCourseVisibilitySchema = ({t}: {t: ITranslateFunction}): InputSchema => {
	return {
		inputType: INPUT_TYPE.SWITCH,
		name: 'visibility',
		label: t('visibility')
	};
};

export const getCourseApplicationStagesSchema = ({
	t,
	locale
}: {
	t: ITranslateFunction;
	locale: string;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'stage_template',
			label: t('stage_template'),
			placeholder: t('select'),
			SWRConfig,
			validations: [{rule: VALIDATION_RULES.REQUIRED}],
			dropdownConfig: {
				api: STAGE_TEMPLATES_API_LINKS.GET_STAGE_TEMPLATES
			},
			options: ({data}: IKbOptionsCallBackParams): IKbOption[] => {
				return (data as {name: string; _id: string}[]).map((template) => ({
					id: template._id,
					value: template._id,
					label: getFieldTranslation({field: template, locale})
				}));
			}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'application_stages',
			label: t('select_stage_to_use'),
			placeholder: t('select'),
			SWRConfig,
			validations: [{rule: VALIDATION_RULES.REQUIRED}],
			multiselect: true,
			dropdownConfig: {
				api: STAGE_TEMPLATES_API_LINKS.GET_STAGE_TEMPLATE_APPLICATION_STAGES({templateId: '', limit: 4000}),
				affectingFieldKey: 'stage_template',
				affectingFieldQueryParamKey: 'template'
			},
			options: ({data}: IKbOptionsCallBackParams): IKbOption[] => {
				return (data as {name: string; _id: string}[]).map((template) => ({
					id: template._id,
					value: template._id,
					label: getFieldTranslation({field: template, locale})
				}));
			}
		}
	];
};

export const getCourseDescriptionSchema = ({activeTab}: {activeTab: string}): InputSchema => {
	return {
		name: `translations.${activeTab}.course_description`,
		inputType: INPUT_TYPE.TEXT_EDITOR,
		component: KbEditor as FunctionComponent<{schema: InputSchema}>,
		excludedToolbarItems: [fontSizeControlItems]
	};
};

export const getCourseRequirementsSchema = ({activeTab}: {activeTab: string}): InputSchema => {
	return {
		name: `translations.${activeTab}.course_requirements`,
		inputType: INPUT_TYPE.TEXT_EDITOR,
		component: KbEditor as FunctionComponent<{schema: InputSchema}>,
		excludedToolbarItems: [fontSizeControlItems]
	};
};

export const getCourseDescriptionAndRequirementsSchema = ({
	t,
	activeTab
}: {
	t: ITranslateFunction;
	activeTab: string;
}): {title: string; schema: InputSchema}[] => {
	return [
		{
			title: t('course_description'),
			schema: {
				name: `translations.${activeTab}.course_description`,
				inputType: INPUT_TYPE.TEXT_EDITOR,
				component: KbEditor as FunctionComponent<{schema: InputSchema}>,
				excludedToolbarItems: [fontSizeControlItems]
			}
		},
		{
			title: t('course_requirements'),
			schema: {
				name: `translations.${activeTab}.course_requirements`,
				inputType: INPUT_TYPE.TEXT_EDITOR,
				component: KbEditor as FunctionComponent<{schema: InputSchema}>,
				excludedToolbarItems: [fontSizeControlItems]
			}
		}
	];
};
