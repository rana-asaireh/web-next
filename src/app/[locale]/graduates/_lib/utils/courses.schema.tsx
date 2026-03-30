import {fontSizeControlItems, INPUT_TYPE, VALIDATION_RULES} from '@bloovo/web-core/constants';
import {IKbOptionsCallBackParams} from '@bloovo/web-core/inputs';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {IKbOption, IKbTab, InputSchema} from '@bloovo/web-core/ui';
import {KbEditor} from '@core-adapter/_lib/components/kb-editor/kb-editor';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {ICoursesFormValues} from '@graduates/_lib/models/courses.interface';
import {Flex, Text, Title} from '@mantine/core';
import {buildLookupUrl, getLookupOptions} from '@settings/_lib/utils/lookups';
import dayjs from 'dayjs';
import {FunctionComponent, ReactNode} from 'react';

export const getCourseBasicDetailsSchema = ({
	t,
	locale,
	isDefaultLanguage = false,
	activeTab,
	isOnsite,
	baseDate
}: {
	t: ITranslateFunction;
	isDefaultLanguage?: boolean;
	locale: string;
	activeTab: string;
	isOnsite?: boolean;
	baseDate?: Date;
}): InputSchema[] => {
	const date = baseDate ?? new Date();
	const todayDate = dayjs(date).toDate();
	const tomorrowDate = dayjs(date).add(1, 'day').toDate();

	if (!isDefaultLanguage) {
		return [
			{
				inputType: INPUT_TYPE.TEXT,
				name: `translations.${activeTab}.title`,
				label: t('course_title'),
				placeholder: t('enter')
			}
		];
	}

	return [
		{
			inputType: INPUT_TYPE.TEXT,
			name: `translations.${activeTab}.title`,
			label: t('course_title'),
			placeholder: t('enter'),
			validations: [{rule: VALIDATION_RULES.REQUIRED}]
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'job_code',
			label: t('course_id'),
			placeholder: t('enter'),
			validations: [{rule: VALIDATION_RULES.REQUIRED}]
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			searchable: false,
			clearable: false,
			name: 'basic_details.location_type',
			label: t('location'),
			options: () => [
				{id: 'online', value: 'online', label: t('online')},
				{id: 'onsite', value: 'onsite', label: t('onsite')}
			],
			validations: [{rule: VALIDATION_RULES.REQUIRED}]
		},
		...(isOnsite
			? [
					{
						inputType: INPUT_TYPE.DROPDOWN,
						name: 'extra_details.job_country',
						label: t('country'),
						placeholder: t('select'),
						validations: [
							{
								rule: 'conditionalValidation',
								dependsOn: ['basic_details.location_type'],
								conditionalValidation({formData}) {
									return {isRequired: formData?.basic_details?.location_type === 'onsite'};
								}
							}
						],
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
					} as InputSchema,
					{
						inputType: INPUT_TYPE.DROPDOWN,
						name: 'extra_details.job_city',
						label: t('city'),
						placeholder: t('select'),
						validations: [
							{
								rule: 'conditionalValidation',
								dependsOn: ['basic_details.location_type'],
								conditionalValidation({formData}) {
									return {isRequired: formData?.basic_details?.location_type === 'onsite'};
								}
							}
						],
						SWRConfig,
						dropdownConfig: {
							api: buildLookupUrl({
								lookupType: 'job_post',
								lookupValue: 'cities',
								queryString: '',
								listOrder: 'job_post:asc'
							}),
							affectingFieldKey: 'extra_details.job_country',
							affectingFieldQueryParamKey: 'country'
						},
						options: ({data}: IKbOptionsCallBackParams): IKbOption[] => {
							return getLookupOptions({
								data,
								lookupType: 'job_post',
								locale
							});
						}
					} as InputSchema
				]
			: []),
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'extra_details.sector',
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
			name: 'extra_details.functional_area',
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
			name: 'extra_details.start_date',
			label: t('start_date'),
			placeholder: t('select'),
			inputType: INPUT_TYPE.DATE_PICKER,
			minDate: todayDate,
			validations: [
				{rule: VALIDATION_RULES.REQUIRED},
				{
					rule: 'dateEarlierThan',
					message: t('field_must_be_less_than', {
						field: t('start_date'),
						value: ''
					}),
					matchField: 'extra_details.expiry_date',
					isWithValue: true
				}
			]
		},
		{
			name: 'extra_details.expiry_date',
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
					matchField: 'extra_details.start_date',
					isWithValue: true
				}
			]
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'basic_details.training_partner',
			label: t('training_partner'),
			placeholder: t('enter')
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'basic_details.program_duration',
			label: t('program_duration'),
			placeholder: t('enter')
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
		name: 'preferable.languages',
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
			name: 'visible_to_jobseeker',
			direction: 'row',
			label: <Text fw="500">{t('visible_to_candidates')}</Text>,
			options: [
				{id: 'yes', value: 'yes', label: t('yes')},
				{id: 'no', value: 'no', label: t('no')}
			]
		},
		{
			inputType: INPUT_TYPE.RADIO,
			name: 'extra_details.internal_hiring',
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

export const getCourseDetailsSchema = ({
	t,
	activeTab,
	isDefaultLanguage = false
}: {
	t: ITranslateFunction;
	activeTab: string;
	isDefaultLanguage?: boolean;
}): {title: ReactNode; schema: InputSchema}[] => {
	const requiredValidation = isDefaultLanguage ? [{rule: VALIDATION_RULES.REQUIRED}] : undefined;
	const getCourseDetailTitle = (key: string): ReactNode => {
		return (
			<Flex gap="xs">
				<Title c={LAYOUT_COLORS.BLACK} order={6}>
					{t(key)}
				</Title>
				{isDefaultLanguage && <Text c={LAYOUT_COLORS.DANGER_COLOR}>*</Text>}
			</Flex>
		);
	};

	return [
		{
			title: getCourseDetailTitle('course_description'),
			schema: {
				name: `translations.${activeTab}.description`,
				inputType: INPUT_TYPE.TEXT_EDITOR,
				component: KbEditor as FunctionComponent<{schema: InputSchema}>,
				excludedToolbarItems: [fontSizeControlItems],
				validations: requiredValidation
			}
		},
		{
			title: getCourseDetailTitle('key_features'),
			schema: {
				name: `translations.${activeTab}.key_features`,
				inputType: INPUT_TYPE.TEXT_EDITOR,
				component: KbEditor as FunctionComponent<{schema: InputSchema}>,
				excludedToolbarItems: [fontSizeControlItems],
				validations: requiredValidation
			}
		},
		{
			title: getCourseDetailTitle('main_objectives'),
			schema: {
				name: `translations.${activeTab}.main_objectives`,
				inputType: INPUT_TYPE.TEXT_EDITOR,
				component: KbEditor as FunctionComponent<{schema: InputSchema}>,
				excludedToolbarItems: [fontSizeControlItems],
				validations: requiredValidation
			}
		}
	];
};

export const getCourseDefaultValues = ({
	languageTabs,
	courseData,
	courseIdSuggestion
}: {
	languageTabs: IKbTab[];
	courseData?: ICoursesFormValues;
	courseIdSuggestion?: number;
}): ICoursesFormValues => {
	const defaultTranslations: Record<string, object> = {};
	// TODO: Workaround for validation error when submitting without visiting all language tabs.
	// The Zod schema (via addToShape in web-core form-schema.validation.ts) creates required
	// intermediate objects for nested paths (e.g. translations.TH). Unvisited tabs never register
	// fields, so translations.TH is undefined and validation fails with "expected object, received undefined".
	// Pre-populating empty translation objects here ensures the expected structure exists on submit.
	// FIX: Make intermediate z.object() nodes optional in addToShape (web-core) so this workaround is no longer needed.
	// But the Fix needs to be tested and make sure it doesn't break other validation scenarios.
	for (const {value} of languageTabs) {
		defaultTranslations[value] = {};
	}

	return courseData
		? {...courseData, translations: {...defaultTranslations, ...courseData.translations}}
		: ({
				translations: defaultTranslations,
				job_code: courseIdSuggestion?.toString() || '',
				basic_details: {
					location_type: 'online'
				},
				extra_details: {
					internal_hiring: 'no'
				},
				preferable: {
					languages: []
				},
				visible_to_jobseeker: 'yes'
			} as unknown as ICoursesFormValues);
};
