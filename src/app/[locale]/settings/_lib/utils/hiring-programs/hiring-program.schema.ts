import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {IKbOptionsCallBackParams} from '@bloovo/web-core/inputs';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbOption, InputSchema} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {SALARY_SCALE_API_LINKS, STAGE_TEMPLATES_API_LINKS} from '@settings/_lib/constants/api';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {IStageTemplate, ISalaryScaleLevel} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {INTERNAL_HIRING_OPTIONS, JOB_POST_DROPDOWN_OPTIONS} from '@settings/_lib/constants/hiring-program.constants';
import {MatchingFormulaItemPath} from '@settings/_lib/models/hiring-program/hiring-program.type';
import {IElasticSearchResponse} from '@core-adapter/_lib/model/fetch.interface';
import {IBaseLookup} from '@settings/_lib/models/lookups.interface';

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
			validations: [{rule: 'required'}]
		},
		{
			name: 'translations.AR.name',
			inputType: INPUT_TYPE.TEXT,
			label: t('arabic_name'),
			placeholder: t('enter'),
			columnsSpan: {base: 12, md: 6},
			validations: [{rule: 'required'}]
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
			SWRConfig,
			dropdownConfig: {
				api: STAGE_TEMPLATES_API_LINKS.GET_ALL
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
		validations: [{rule: 'required'}],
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
	options: IKbOption[];
}): InputSchema => ({
	name: `matching_formula.${formulaFieldIndex}.field`,
	inputType: INPUT_TYPE.DROPDOWN,
	label: t('candidate_matching_formula'),
	SWRConfig,
	placeholder: t('select'),
	searchable: true,
	validations: [{rule: 'required'}],
	options: () => options
});

/**
 * Schema for sub-field dropdown (composite fields)
 */
export const getFormulaSubFieldDropdownSchema = ({
	t,
	namePrefix,
	options,
	isRequired
}: {
	t: ITranslateFunction;
	namePrefix: MatchingFormulaItemPath;
	options: IKbOption[];
	isRequired: boolean;
}): InputSchema => ({
	name: `${namePrefix}.sub_field`,
	inputType: INPUT_TYPE.DROPDOWN,
	SWRConfig,
	label: t('sub_field'),
	placeholder: t('select'),
	searchable: true,
	validations: isRequired ? [{rule: 'required'}] : [],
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
	validations: [{rule: 'required'}],
	options: () => options
});

/**
 * Schema for comparison values dropdown
 *
 * @param options - Static options for dropdown_list type fields
 * @param dropdownConfig - API config for dropdown_values type fields
 * @param optionsTransformer - Function to transform API response to IKbOption[]
 */
export const getFormulaComparisonValuesSchema = ({
	t,
	namePrefix,
	options,
	isCreatable,
	dropdownConfig,
	isNoticePeriodsType,
	optionsTransformer
}: {
	t: ITranslateFunction;
	namePrefix: MatchingFormulaItemPath;
	options?: IKbOption[];
	isCreatable: boolean;
	dropdownConfig?: {api: string};
	isNoticePeriodsType?: boolean;
	optionsTransformer?: ({data}: IKbOptionsCallBackParams) => IKbOption[];
}): InputSchema => ({
	name: `${namePrefix}.value`,
	inputType: INPUT_TYPE.DROPDOWN,
	SWRConfig,
	label: t('comparison_values'),
	placeholder: t('select'),
	searchable: true,
	multiselect: true,
	size: 'md',
	creatable: isCreatable,
	validations: [{rule: 'required'}],
	dropdownConfig: {
		...dropdownConfig,
		...(isNoticePeriodsType && {
			paginationCallBack: ({data}) => {
				const elasticData = data as IElasticSearchResponse<IBaseLookup>;

				return elasticData.hits.hits.map((hit) => ({...hit._source, _id: hit._id}));
			}
		})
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
	label: t('is_internal_data_hub')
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
	label: t('is_relative')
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
	label: t('compare_from_job_post')
});
// ============================================
// Compare Job Post Schema Generators
// ============================================

/**
 * Schema for job post dropdown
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
	validations: [{rule: 'required'}],
	options: () =>
		JOB_POST_DROPDOWN_OPTIONS.map((opt) => ({
			id: opt,
			value: `extra_details.${opt}`,
			label: t(opt)
		}))
});

/**
 * Schema for salary scale level dropdown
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
	validations: [{rule: 'required'}],
	dropdownConfig: {
		api: SALARY_SCALE_API_LINKS.GET_LEVELS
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
 * Schema for comparison order text input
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
	validations: [{rule: 'required'}]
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
	label: t('is_job_level_related')
});

/**
 * Schema for job level mismatch comparison order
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
	validations: [{rule: 'required'}]
});
