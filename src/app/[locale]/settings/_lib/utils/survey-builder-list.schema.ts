import {INPUT_TYPE, VALIDATION_RULES} from '@bloovo/web-core/constants';
import {InputSchema} from '@bloovo/web-core/ui';
import {
	ITranslateFunction,
	LanguagesAbbreviations
} from '@bloovo/web-core/models';
import {ISurveyCategory} from '../models/survey-builder-list.interface';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {getFieldTranslation} from '@bloovo/web-core/utils';

export const getSurveyBuilderBasicDetailsSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => {
	return {
		name: 'name',
		inputType: INPUT_TYPE.TEXT,
		label: t('survey_name'),
		validations: [{rule: VALIDATION_RULES.REQUIRED}]
	};
};

// Schema for category selection (dynamic based on available categories)
export const getCategorySelectionSchema = ({
	t,
	categories,
	locale
}: {
	t: ITranslateFunction;
	categories: ISurveyCategory[];
	locale: LanguagesAbbreviations;
}): InputSchema => {
	return {
		name: 'selectedCategories',
		inputType: INPUT_TYPE.CHECKBOX,
		label: t('select_categories'),
		validations: [
			{
				rule: VALIDATION_RULES.REQUIRED,
				message: t('select_categories_required')
			}
		],
		spacing: 'sm',
		checkboxSpan: {base: 12, md: 6, xl: 3},
		options: categories.map((category: ISurveyCategory) => ({
			id: category._id,
			value: category._id,
			label: getFieldTranslation({
				field: category,
				locale
			})
		}))
	};
};

export const getSurveyBuilderCategoryCriteriaSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => {
	return {
		name: 'categories',
		inputType: INPUT_TYPE.COMPOSITE,
		children: [
			{
				name: 'weight',
				inputType: INPUT_TYPE.NUMBER,
				label: t('total_weight'),
				min: 0,
				max: 100,
				validations: [
					{rule: VALIDATION_RULES.REQUIRED},
					{rule: VALIDATION_RULES.MAX, value: 100},
					{rule: VALIDATION_RULES.MIN, value: 0}
				]
			},
			{
				name: 'criteria',
				inputType: INPUT_TYPE.COMPOSITE,
				children: [
					{
						name: 'display_name',
						inputType: INPUT_TYPE.TEXT_AREA,
						label: t('criteria_name'),
						validations: [
							{
								rule: VALIDATION_RULES.CONDITIONAL_REQUIRED,
								matchField: 'type',
								values: ['free_question']
							}
						]
					},
					{
						name: 'weight',
						inputType: INPUT_TYPE.NUMBER,
						label: t('weight'),
						min: 0,
						max: 100,
						validations: [
							{
								rule: VALIDATION_RULES.CONDITIONAL_REQUIRED,
								matchField: 'type',
								values: ['yes_or_no_question', 'free_question']
							},
							{rule: VALIDATION_RULES.MAX, value: 100},
							{rule: VALIDATION_RULES.MIN, value: 0}
						]
					},
					{
						name: 'type',
						inputType: INPUT_TYPE.DROPDOWN,
						label: t('type'),
						clearable: false,
						searchable: false,
						SWRConfig,
						validations: [{rule: VALIDATION_RULES.REQUIRED}],
						options: () => [
							{
								label: t('weighted_question'),
								value: 'weighted_question',
								id: 'weighted_question'
							},
							{
								label: t('yes_or_no_question'),
								value: 'yes_or_no_question',
								id: 'yes_or_no_question'
							},
							{
								label: t('free_question'),
								value: 'free_question',
								id: 'free_question'
							}
						]
					}
				]
			}
		]
	};
};

// Schema for add new category translated input
export const getAddCategoryTranslatedInputSchema = ({
	t,
	languageAbbreviation,
	languageLabel,
	isDefault
}: {
	t: ITranslateFunction;
	languageAbbreviation: string;
	languageLabel: string;
	isDefault: boolean;
}): InputSchema => {
	return {
		name: `translations.${languageAbbreviation}.name`,
		inputType: INPUT_TYPE.TEXT,
		label: t('category_name_in_language', {language: languageLabel}),
		placeholder: t('enter'),
		...(isDefault && {validations: [{rule: VALIDATION_RULES.REQUIRED}]})
	};
};

export const getSurveyBuilderMarkingCriteriaSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => {
	return {
		name: 'survey_marking_criteria',
		inputType: INPUT_TYPE.COMPOSITE,
		children: [
			{
				name: 'name',
				inputType: INPUT_TYPE.TEXT,
				label: t('name'),
				validations: [{rule: VALIDATION_RULES.REQUIRED}]
			},
			{
				name: 'value',
				inputType: INPUT_TYPE.NUMBER,
				label: t('value'),
				validations: [{rule: VALIDATION_RULES.REQUIRED}]
			}
		]
	};
};

export const getSurveyBuilderRecommendationOptionsSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => {
	return {
		name: 'recommendation_options',
		inputType: INPUT_TYPE.COMPOSITE,
		children: [
			{
				name: 'name',
				inputType: INPUT_TYPE.TEXT,
				label: t('name'),
				validations: [{rule: VALIDATION_RULES.REQUIRED}]
			}
		]
	};
};
