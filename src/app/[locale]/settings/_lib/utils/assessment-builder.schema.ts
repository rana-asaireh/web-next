import {InputSchema} from '@bloovo/web-core/ui';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IInputBuilderSchema} from '@settings/_lib/models/input-builder/input-builder.interface';
import {InputBuilderTypes} from '@settings/_lib/constants/input-builder/input-builder.constants';
import {getPrefixedFieldName} from '@settings/_lib/utils/input-builder/input-builder.utils';
import AssessmentBuilderSingleChoiceForm from '@/app/[locale]/settings/_lib/components/assessment-builder/assessment-builder-single-choice-form';

/**
 * Main validation schema for the Assessment Builder form.
 * Used with useZodForm to generate Zod validations.
 */
export const getAssessmentBuilderValidationsSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema[] => {
	return [
		{
			name: 'name',
			inputType: INPUT_TYPE.TEXT,
			label: t('name'),
			validations: [{rule: 'required'}]
		},
		{
			name: 'time',
			inputType: INPUT_TYPE.NUMBER,
			label: t('time'),
			validations: [{rule: 'required'}, {rule: 'min', value: 1}]
		},
		{
			name: 'score',
			inputType: INPUT_TYPE.NUMBER,
			label: t('score'),
			validations: [{rule: 'required'}, {rule: 'min', value: 1}]
		},
		{
			name: 'pass_score',
			inputType: INPUT_TYPE.NUMBER,
			label: t('pass_score'),
			validations: [{rule: 'required'}, {rule: 'min', value: 0}]
		},
		{
			name: 'description',
			inputType: INPUT_TYPE.TEXT_AREA,
			label: t('description')
		},
		{
			inputType: INPUT_TYPE.COMPOSITE,
			name: 'questions',
			children: [
				{
					name: 'title',
					inputType: INPUT_TYPE.TEXT_AREA,
					validations: [{rule: 'required'}]
				},
				{
					name: 'time',
					inputType: INPUT_TYPE.NUMBER,
					validations: [{rule: 'required'}, {rule: 'min', value: 1}]
				},
				{
					name: 'weight',
					inputType: INPUT_TYPE.NUMBER,
					validations: [{rule: 'required'}, {rule: 'min', value: 1}]
				},
				{
					name: 'input_definition.type',
					inputType: INPUT_TYPE.DROPDOWN,
					validations: [{rule: 'required'}]
				},
				{
					name: 'input_definition.options',
					inputType: INPUT_TYPE.COMPOSITE,
					validations: [
						{rule: 'required', message: t('options_required')}
					],
					children: [
						{
							name: 'option',
							inputType: INPUT_TYPE.TEXT_AREA,
							validations: [{rule: 'required'}]
						},
						{
							name: 'with_checkbox',
							inputType: INPUT_TYPE.SWITCH
						}
					]
				}
			]
		}
	];
};

// Individual InputSchema functions for KbInputsRenderer components

export const getAssessmentNameInputSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => {
	return {
		name: 'name',
		inputType: INPUT_TYPE.TEXT,
		label: t('name'),
		validations: [{rule: 'required'}]
	};
};

export const getAssessmentTimeInputSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => {
	return {
		name: 'time',
		inputType: INPUT_TYPE.NUMBER,
		label: t('time'),
		validations: [{rule: 'required'}, {rule: 'min', value: 1}]
	};
};

export const getAssessmentScoreInputSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => {
	return {
		name: 'score',
		inputType: INPUT_TYPE.NUMBER,
		label: t('score'),
		validations: [{rule: 'required'}, {rule: 'min', value: 1}]
	};
};

export const getAssessmentPassScoreInputSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => {
	return {
		name: 'pass_score',
		inputType: INPUT_TYPE.NUMBER,
		label: t('pass_score'),
		validations: [{rule: 'required'}, {rule: 'min', value: 0}]
	};
};

export const getAssessmentDescriptionInputSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => {
	return {
		name: 'description',
		inputType: INPUT_TYPE.TEXT_AREA,
		label: t('description')
	};
};

/**
 * Creates an InputSchema for the question title field in assessment builder.
 */
export const getQuestionTitleInputSchema = ({
	t,
	fieldNamePrefix
}: {
	t: ITranslateFunction;
	fieldNamePrefix?: string;
}): InputSchema => {
	return {
		name: getPrefixedFieldName('title', fieldNamePrefix),
		label: t('question_title'),
		inputType: INPUT_TYPE.TEXT,
		validations: [{rule: 'required'}]
	};
};

/**
 * Creates an InputSchema for the question time field in assessment builder.
 */
export const getQuestionTimeInputSchema = ({
	t,
	fieldNamePrefix
}: {
	t: ITranslateFunction;
	fieldNamePrefix?: string;
}): InputSchema => {
	return {
		name: getPrefixedFieldName('time', fieldNamePrefix),
		label: t('question_time'),
		inputType: INPUT_TYPE.NUMBER,
		validations: [{rule: 'required'}, {rule: 'min', value: 1}]
	};
};

/**
 * Creates an InputSchema for the question weight field in assessment builder.
 */
export const getQuestionWeightInputSchema = ({
	t,
	fieldNamePrefix
}: {
	t: ITranslateFunction;
	fieldNamePrefix?: string;
}): InputSchema => {
	return {
		name: getPrefixedFieldName('weight', fieldNamePrefix),
		label: t('question_weight'),
		inputType: INPUT_TYPE.NUMBER,
		validations: [{rule: 'required'}, {rule: 'min', value: 1}]
	};
};

/**
 * Provides a schema mapping for the Assessment Builder input builder form.
 */
export const getInputBuilderSchemaForAssessmentBuilder = ({
	fieldNamePrefix
}: {
	fieldNamePrefix?: string;
}): IInputBuilderSchema => {
	return {
		[InputBuilderTypes.SINGLE_CHOICES]: () => [
			{
				baseComponent: AssessmentBuilderSingleChoiceForm,
				baseComponentProps: {
					fieldNamePrefix
				}
			}
		]
	};
};

export const getSingleChoiceSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.COMPOSITE,
		name: 'options',
		children: [
			{
				name: 'option',
				inputType: INPUT_TYPE.TEXT_AREA,
				validations: [{rule: 'required'}]
			},
			{
				name: 'with_checkbox',
				label: t('is_correct_answer'),
				inputType: INPUT_TYPE.SWITCH,
				size: 'xs'
			}
		]
	};
};
