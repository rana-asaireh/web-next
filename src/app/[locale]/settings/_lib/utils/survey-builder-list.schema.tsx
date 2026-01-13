import {INPUT_TYPE, VALIDATION_RULES} from '@bloovo/web-core/constants';
import {InputSchema, KbTruncatedText} from '@bloovo/web-core/ui';
import {ITranslateFunction, LanguagesAbbreviations} from '@bloovo/web-core/models';
import {ISurveyCategory} from '@settings/_lib/models/survey-builder.interface';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {CRITERIA_TYPES} from '@settings/_lib/constants/survey-builder.constant';

export const getSurveyBuilderNameSchema = ({t}: {t: ITranslateFunction}): InputSchema => {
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
		options: categories.map((category: ISurveyCategory) => {
			const categoryName = getFieldTranslation({
				field: category,
				locale
			});

			return {
				id: category._id,
				value: category._id,
				label: (
					<KbTruncatedText tooltipText={categoryName} textSchema={{lineClamp: 1, truncate: false}}>
						{categoryName}
					</KbTruncatedText>
				)
			};
		})
	};
};

export const getSurveyBuilderCategoryCriteriaSchema = ({
	t,
	isRequired
}: {
	t: ITranslateFunction;
	isRequired?: boolean;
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
				inputHint: t('weight_description'),
				inputHintType: 'warning',
				validations: [{rule: VALIDATION_RULES.REQUIRED}]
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
							...(isRequired ? [{rule: VALIDATION_RULES.REQUIRED}] : []),
							{
								rule: VALIDATION_RULES.DEPENDENT_FIELD_REQUIRED,
								matchField: 'type',
								dependentValues: [CRITERIA_TYPES.WEIGHTED_QUESTION, CRITERIA_TYPES.YES_OR_NO_QUESTION],
								message: t('field_required')
							}
						]
					},
					{
						name: 'weight',
						inputType: INPUT_TYPE.NUMBER,
						label: t('weight'),
						min: 0,
						max: 100,
						inputHint: t('inner_weights_should_equal_100'),
						inputHintType: 'warning',
						validations: [
							...(isRequired ? [{rule: VALIDATION_RULES.REQUIRED}] : []),
							{
								rule: VALIDATION_RULES.DEPENDENT_FIELD_REQUIRED,
								matchField: 'type',
								dependentValues: [CRITERIA_TYPES.WEIGHTED_QUESTION],
								message: t('field_required')
							}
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
						options: () =>
							Object.values(CRITERIA_TYPES).map((type) => ({
								label: t(type),
								value: type,
								id: type
							}))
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

export const getSurveyBuilderMarkingCriteriaSchema = ({t}: {t: ITranslateFunction}): InputSchema => {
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
				min: 0,
				max: 100,
				label: t('value'),
				validations: [{rule: VALIDATION_RULES.REQUIRED}]
			}
		]
	};
};

export const getSurveyBuilderRecommendationOptionsSchema = ({t}: {t: ITranslateFunction}): InputSchema => {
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
