/* eslint-disable max-lines */

import {INPUT_TYPE, VALIDATION_RULES} from '@bloovo/web-core/constants';
import {IKbOptionsCallBackParams} from '@bloovo/web-core/inputs';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbOption, InputSchema} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {LOOKUP_LINKS, OFFER_API_LINKS, STAGE_TEMPLATES_API_LINKS} from '@settings/_lib/constants/api';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {
	IStageTemplate,
	ISalaryScaleLevel,
	IJobseekerField
} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {
	INTERNAL_HIRING_OPTIONS,
	JOB_POST_DROPDOWN_OPTIONS,
	SALARY_SCALE_UNITS_KEY
} from '@settings/_lib/constants/hiring-program.constants';
import {MatchingFormulaItemPath} from '@settings/_lib/models/hiring-program/hiring-program.type';
import {getLookupOptions} from '../lookups';
import {
	findInputSchemaById,
	findSubFieldByKey,
	getOptionsThatsMakeSubFieldRequired,
	isCompositeType
} from './hiring-program.utils';

// ============================================
// Form Schemas
// ============================================

/**
 * Returns the basic information schema for hiring program form
 */
export const getHiringProgramBasicInfoSchema = ({
	t,
	locale,
	isStageTemplateEnabled
}: {
	t: ITranslateFunction;
	locale: string;
	isStageTemplateEnabled: boolean;
}): InputSchema[] => {
	const baseSchema: InputSchema[] = [
		{
			name: 'name',
			inputType: INPUT_TYPE.TEXT,
			label: t('english_name'),
			placeholder: t('enter'),
			columnsSpan: {base: 12, md: 6},
			shouldUnregister: true,
			validations: [{rule: VALIDATION_RULES.REQUIRED}]
		},
		{
			name: 'translations.AR.name',
			inputType: INPUT_TYPE.TEXT,
			label: t('arabic_name'),
			placeholder: t('enter'),
			columnsSpan: {base: 12, md: 6},
			shouldUnregister: true,
			validations: [{rule: VALIDATION_RULES.REQUIRED}]
		}
	];

	// Insert stage template before internal hiring
	if (isStageTemplateEnabled) {
		baseSchema.push({
			name: 'stage_template',
			inputType: INPUT_TYPE.DROPDOWN,
			label: t('stage_template'),
			placeholder: t('select'),
			columnsSpan: {base: 12, md: 6},
			searchable: true,
			clearable: true,
			shouldUnregister: true,
			SWRConfig,
			dropdownConfig: {
				api: STAGE_TEMPLATES_API_LINKS.GET_ALL,
				searchTermKey: 'query'
			},
			options: ({data}): IKbOption[] => {
				const templates = data as IStageTemplate[];

				return (
					templates?.map((template) => ({
						id: template._id,
						value: template._id,
						label: getFieldTranslation({
							field: template,
							locale,
							translationKey: 'name'
						})
					})) || []
				);
			}
		});
	}

	// Add internal hiring AFTER stage or normally
	baseSchema.push({
		name: 'internal_hiring',
		inputType: INPUT_TYPE.RADIO,
		label: t('internal_hiring'),
		columnsSpan: {base: 12, md: 6},
		shouldUnregister: true,
		validations: [{rule: VALIDATION_RULES.REQUIRED}],
		options: INTERNAL_HIRING_OPTIONS.map((opt) => ({
			...opt,
			label: t(opt.label)
		})),
		direction: 'row'
	});

	return baseSchema;
};

// ============================================
// Formula Item Schema Generators (SRP: each function = one schema)
// ============================================

/**
 * Schema for field dropdown in formula item
 */
export const getCandidateMatchingFormulaFieldSchema = ({
	t,
	formulaFieldIndex,
	options
}: {
	t: ITranslateFunction;
	formulaFieldIndex: number;
	jobseekerFields?: IJobseekerField[];
	options: IKbOption[];
}): InputSchema => ({
	name: `matching_formula.${formulaFieldIndex}.field`,
	inputType: INPUT_TYPE.DROPDOWN,
	label: t('candidate_matching_formula'),
	SWRConfig,
	placeholder: t('select'),
	searchable: true,
	shouldUnregister: true,
	validations: [{rule: VALIDATION_RULES.REQUIRED}],
	options: () => options
});

/**
 * Schema for sub-field dropdown (composite fields)
 * Required when: field is composite type AND relation !== '$hasValue'
 */
export const getFormulaSubFieldDropdownSchema = ({
	t,
	namePrefix,
	options,
	jobseekerFields
}: {
	t: ITranslateFunction;
	namePrefix: MatchingFormulaItemPath;
	options: IKbOption[];
	jobseekerFields?: IJobseekerField[];
}): InputSchema => ({
	name: `${namePrefix}.sub_field`,
	inputType: INPUT_TYPE.DROPDOWN,
	SWRConfig,
	label: t('sub_field'),
	placeholder: t('select'),
	searchable: true,
	shouldUnregister: true,
	validations: [
		{
			dependsOn: ['$item.relation', '$item.field'],
			rule: 'conditionalValidation',
			conditionalValidation: ({itemData}) => {
				const fieldObj = findInputSchemaById(jobseekerFields || [], itemData?.field);
				const relationValue = itemData?.relation;
				// Required when field is composite AND relation is not '$hasValue'
				if (isCompositeType(fieldObj) && relationValue !== '$hasValue') {
					return {isRequired: true};
				}

				return {isRequired: false};
			}
		}
	],
	options: () => options
});

/**
 * Schema for relation dropdown
 */
export const getFormulaRelationDropdownSchema = ({
	t,
	namePrefix,
	options
}: {
	t: ITranslateFunction;
	namePrefix: MatchingFormulaItemPath;
	options: IKbOption[];
}): InputSchema => ({
	name: `${namePrefix}.relation`,
	inputType: INPUT_TYPE.DROPDOWN,
	SWRConfig,
	label: t('relation'),
	placeholder: t('select'),
	searchable: false,
	shouldUnregister: true,
	validations: [{rule: VALIDATION_RULES.REQUIRED}],
	options: () => options
});

/**
 * Schema for comparison values dropdown
 * Required when: relation !== '$hasValue' AND compare_from_job_post !== true
 *
 * @param options - Static options for dropdown_list type fields
 * @param dropdownConfig - API config for dropdown_values type fields
 * @param optionsTransformer - Function to transform API response to IKbOption[]
 * @param paginationCallBack - Function to extract array from API response (for ES format responses)
 */
export const getFormulaComparisonValuesSchema = ({
	t,
	namePrefix,
	options,
	isCreatable = false,
	dropdownConfig,
	inputHint,
	placeholder,
	optionsTransformer,
	paginationCallBack
}: {
	t: ITranslateFunction;
	namePrefix: MatchingFormulaItemPath;
	options?: IKbOption[];
	inputHint?: string;
	isCreatable?: boolean;
	placeholder?: string;
	dropdownConfig?: {api: string};
	optionsTransformer?: ({data}: IKbOptionsCallBackParams) => IKbOption[];
	paginationCallBack?: ({data}: {data: unknown}) => unknown[];
}): InputSchema => ({
	name: `${namePrefix}.value`,
	inputType: INPUT_TYPE.DROPDOWN,
	SWRConfig,
	label: t('comparison_values'),
	placeholder: placeholder || t('select'),
	searchable: true,
	multiselect: true,
	inputHint: inputHint,
	size: 'md',
	creatable: isCreatable,
	shouldUnregister: true,
	validations: [
		{
			dependsOn: ['$item.relation', '$item.compare_from_job_post'],
			rule: 'conditionalValidation',
			conditionalValidation: ({itemData}) => {
				const relationValue = itemData?.relation;
				const compareFromJobPostValue = !!itemData?.compare_from_job_post;
				// Required when relation is NOT '$hasValue' AND compare_from_job_post is false
				if (
					[...getOptionsThatsMakeSubFieldRequired(), ''].includes(relationValue) &&
					!compareFromJobPostValue
				) {
					return {isRequired: true};
				}

				return {isRequired: false};
			}
		}
	],
	dropdownConfig: {
		...dropdownConfig,
		paginationCallBack
	},
	options: dropdownConfig && optionsTransformer ? optionsTransformer : () => options || []
});

/**
 * Schema for is_internal_data_hub switch
 */
export const getIsInternalDataHubSchema = ({
	t,
	formulaFieldIndex
}: {
	t: ITranslateFunction;
	formulaFieldIndex: number;
}): InputSchema => ({
	name: `matching_formula.${formulaFieldIndex}.is_internal_data_hub`,
	inputType: INPUT_TYPE.SWITCH,
	label: t('is_internal_data_hub'),
	shouldUnregister: true
});

/**
 * Schema for is_relative switch (for date fields)
 */
export const getIsRelativeSchema = ({
	t,
	namePrefix
}: {
	t: ITranslateFunction;
	namePrefix: MatchingFormulaItemPath;
}): InputSchema => ({
	name: `${namePrefix}.is_relative`,
	inputType: INPUT_TYPE.SWITCH,
	label: t('is_relative'),
	shouldUnregister: true
});

/**
 * Schema for compare_from_job_post switch
 */
export const getCompareFromJobPostSchema = ({
	t,
	namePrefix
}: {
	t: ITranslateFunction;
	namePrefix: MatchingFormulaItemPath;
}): InputSchema => ({
	name: `${namePrefix}.compare_from_job_post`,
	inputType: INPUT_TYPE.SWITCH,
	label: t('compare_from_job_post'),
	shouldUnregister: true
});
// ============================================
// Compare Job Post Schema Generators
// ============================================

/**
 * Schema for job post dropdown
 * Required when: compare_from_job_post === true
 */
export const getJobPostDropdownSchema = ({
	t,
	namePrefix
}: {
	t: ITranslateFunction;
	namePrefix: MatchingFormulaItemPath;
}): InputSchema => ({
	name: `${namePrefix}.jobpost_dropdown`,
	inputType: INPUT_TYPE.DROPDOWN,
	label: t('job_post_dropdown'),
	SWRConfig,
	placeholder: t('select'),
	searchable: true,
	shouldUnregister: true,
	validations: [
		{
			dependsOn: ['$item.compare_from_job_post'],
			rule: 'conditionalValidation',
			conditionalValidation: ({itemData}) => {
				const compareFromJobPostValue = itemData?.compare_from_job_post;
				// Required when compare_from_job_post is true
				if (compareFromJobPostValue) {
					return {isRequired: true};
				}

				return {isRequired: false};
			}
		}
	],
	options: () =>
		JOB_POST_DROPDOWN_OPTIONS.map((opt) => ({
			id: opt,
			value: `extra_details.${opt}`,
			label: t(opt)
		}))
});

/**
 * Schema for salary scale level dropdown
 * Required when: jobpost_dropdown === 'extra_details.salary_scale_units'
 */
export const getSalaryScaleLevelDropdownSchema = ({
	t,
	namePrefix
}: {
	t: ITranslateFunction;
	namePrefix: MatchingFormulaItemPath;
}): InputSchema => ({
	name: `${namePrefix}.salary_scale_level`,
	inputType: INPUT_TYPE.DROPDOWN,
	label: t('salary_scale_level'),
	placeholder: t('select'),
	searchable: true,
	shouldUnregister: true,
	validations: [
		{
			dependsOn: ['$item.jobpost_dropdown'],
			rule: 'conditionalValidation',
			conditionalValidation: ({itemData}) => {
				const jobPostDropdownValue = itemData?.jobpost_dropdown;
				// Required when jobpost_dropdown is salary_scale_units
				if (jobPostDropdownValue === SALARY_SCALE_UNITS_KEY) {
					return {isRequired: true};
				}

				return {isRequired: false};
			}
		}
	],
	dropdownConfig: {
		api: OFFER_API_LINKS.OFFER_LETTERS_SALARY_SCALE_LEVELS
	},
	options: ({data}): IKbOption[] => {
		const levels = data as ISalaryScaleLevel[];

		return levels?.map((level) => ({
			id: level._id,
			value: level._id,
			label: level.name
		}));
	},
	SWRConfig
});

/**
 * Schema for country dropdown in comparison values
 * Required when:
 * - relation !== '$hasValue'
 * - AND compare_from_job_post !== true
 * - AND effective field's dropdown_values_key is 'cities' or 'universities'
 */
export const getFormulaComparisonValuesCountryDropdownSchema = ({
	t,
	namePrefix,
	locale,
	jobseekerFields
}: {
	t: ITranslateFunction;
	namePrefix: MatchingFormulaItemPath;
	locale: string;
	jobseekerFields?: IJobseekerField[];
}): InputSchema => ({
	name: `${namePrefix}.country`,
	inputType: INPUT_TYPE.DROPDOWN,
	SWRConfig,
	label: t('country'),
	placeholder: t('select'),
	shouldUnregister: true,
	validations: [
		{
			dependsOn: ['$item.field', '$item.sub_field', '$item.relation', '$item.compare_from_job_post'],
			rule: 'conditionalValidation',
			conditionalValidation: ({itemData}) => {
				const fieldValue = itemData?.field;
				const subFieldValue = itemData?.sub_field;
				const relationValue = itemData?.relation;
				const compareFromJobPostValue = !!itemData?.compare_from_job_post;

				// Step 1: Resolve effective field to get dropdown_values_key
				const selectedField = findInputSchemaById(jobseekerFields || [], fieldValue);
				if (!selectedField) return {isRequired: false};

				let dropdownValuesKey: string | undefined;
				if (isCompositeType(selectedField)) {
					const selectedSubField = findSubFieldByKey(selectedField, subFieldValue || '');
					dropdownValuesKey = selectedSubField?.dropdown_values_key;
				} else {
					dropdownValuesKey = selectedField.dropdown_values_key;
				}

				// Step 2: Check if dropdown_values_key is 'cities' or 'universities'
				const isCountryDependentField = ['cities', 'universities'].includes(dropdownValuesKey || '');
				if (!isCountryDependentField) return {isRequired: false};

				// Step 3: Check standard visibility conditions (same as comparison values)
				const isValidRelation = [...getOptionsThatsMakeSubFieldRequired(), ''].includes(relationValue);
				if (isValidRelation && !compareFromJobPostValue) {
					return {isRequired: true};
				}

				return {isRequired: false};
			}
		}
	],
	dropdownConfig: {
		api: `${LOOKUP_LINKS.COUNTRIES({lookupType: 'job_seeker'})}&sort=job_seeker:asc`
	},
	options: ({data}): IKbOption[] => {
		return getLookupOptions({data, locale, lookupType: 'job_seeker'});
	}
});

/**
 * Schema for comparison order text input
 * Required when: jobpost_dropdown === 'extra_details.salary_scale_units'
 */
export const getComparisonOrderSchema = ({
	t,
	namePrefix
}: {
	t: ITranslateFunction;
	namePrefix: MatchingFormulaItemPath;
}): InputSchema => ({
	name: `${namePrefix}.comparison_order`,
	inputType: INPUT_TYPE.NUMBER,
	label: t('comparison_order'),
	placeholder: t('enter'),
	showCounter: true,
	shouldUnregister: true,
	validations: [
		{
			dependsOn: ['$item.jobpost_dropdown'],
			rule: 'conditionalValidation',
			conditionalValidation: ({itemData}) => {
				const jobPostDropdownValue = itemData?.jobpost_dropdown;
				// Required when jobpost_dropdown is salary_scale_units
				if (jobPostDropdownValue === SALARY_SCALE_UNITS_KEY) {
					return {isRequired: true};
				}

				return {isRequired: false};
			}
		}
	]
});

/**
 * Schema for is_job_level_related switch
 */
export const getIsJobLevelRelatedSchema = ({
	t,
	namePrefix
}: {
	t: ITranslateFunction;
	namePrefix: MatchingFormulaItemPath;
}): InputSchema => ({
	name: `${namePrefix}.is_job_level_related`,
	inputType: INPUT_TYPE.SWITCH,
	label: t('is_job_level_related'),
	shouldUnregister: true
});

/**
 * Schema for job level mismatch comparison order
 * Required when: is_job_level_related === true
 */
export const getJobLevelMismatchOrderSchema = ({
	t,
	namePrefix
}: {
	t: ITranslateFunction;
	namePrefix: MatchingFormulaItemPath;
}): InputSchema => ({
	name: `${namePrefix}.job_level_mismatch_comparison_order`,
	inputType: INPUT_TYPE.NUMBER,
	label: t('job_level_mismatch_comparison_order'),
	placeholder: t('enter'),
	shouldUnregister: true,
	validations: [
		{
			dependsOn: ['$item.is_job_level_related'],
			rule: 'conditionalValidation',
			conditionalValidation: ({itemData}) => {
				const isJobLevelRelatedValue = itemData?.is_job_level_related;
				// Required when is_job_level_related is true
				if (isJobLevelRelatedValue === true) {
					return {isRequired: true};
				}

				return {isRequired: false};
			}
		}
	]
});

/**
 * Returns the full form schema including basic info and matching formula
 */
export const getHiringProgramFormSchema = ({
	t,
	jobseekerFields
}: {
	t: ITranslateFunction;
	jobseekerFields: IJobseekerField[];
}): InputSchema[] => {
	const basicInfoSchema = getHiringProgramBasicInfoSchema({
		t,
		locale: 'en',
		isStageTemplateEnabled: false
	});

	return [
		...basicInfoSchema,
		{
			name: 'matching_formula',
			inputType: INPUT_TYPE.COMPOSITE,
			children: [
				{
					...getCandidateMatchingFormulaFieldSchema({t, formulaFieldIndex: 0, options: []}),
					name: 'field'
				},
				{
					...getFormulaSubFieldDropdownSchema({
						t,
						namePrefix: 'matching_formula.0',
						options: [],
						jobseekerFields
					}),
					name: 'sub_field'
				},
				{
					...getFormulaRelationDropdownSchema({t, namePrefix: 'matching_formula.0', options: []}),
					name: 'relation'
				},
				{
					...getFormulaComparisonValuesSchema({t, namePrefix: 'matching_formula.0'}),
					name: 'value'
				},
				{
					...getFormulaComparisonValuesCountryDropdownSchema({
						t,
						namePrefix: 'matching_formula.0',
						locale: 'en',
						jobseekerFields
					}),
					name: 'country'
				},
				{
					...getJobPostDropdownSchema({t, namePrefix: 'matching_formula.0'}),
					name: 'jobpost_dropdown'
				},
				{
					...getSalaryScaleLevelDropdownSchema({t, namePrefix: 'matching_formula.0'}),
					name: 'salary_scale_level'
				},
				{
					...getComparisonOrderSchema({t, namePrefix: 'matching_formula.0'}),
					name: 'comparison_order'
				},
				{
					...getJobLevelMismatchOrderSchema({t, namePrefix: 'matching_formula.0'}),
					name: 'job_level_mismatch_comparison_order'
				}
			]
		}
	];
};
