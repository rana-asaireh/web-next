import {InputSchema} from '@bloovo/web-core/ui';
import {DURATION_LIMIT, INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IInputBuilderSchema} from '@settings/_lib/models/input-builder/input-builder.interface';
import {InputBuilderTypes} from '@settings/_lib/constants/input-builder/input-builder.constants';
import {getPrefixedFieldName} from '@settings/_lib/utils/input-builder/input-builder.utils';
import AssessmentBuilderSingleChoiceForm from '@settings/_lib/components/assessment-builder/assessment-builder-single-choice-form';
import {MAX_QUESTION_WEIGHT} from '@settings/_lib/constants/constants';

export const getQuestionDetailsInputsSchemas = ({
	t,
	fieldNamePrefix
}: {
	t: ITranslateFunction;
	fieldNamePrefix?: string;
}): InputSchema[] => {
	return [
		{
			name: getPrefixedFieldName('title', fieldNamePrefix),
			label: t('question_title'),
			inputType: INPUT_TYPE.TEXT,
			validations: [{rule: 'required'}]
		},
		{
			name: getPrefixedFieldName('time', fieldNamePrefix),
			label: t('question_time'),
			inputType: INPUT_TYPE.NUMBER,
			min: 0,
			max: DURATION_LIMIT,
			validations: [{rule: 'required'}]
		},
		{
			name: getPrefixedFieldName('weight', fieldNamePrefix),
			label: t('question_weight'),
			min: 0,
			max: MAX_QUESTION_WEIGHT,
			inputType: INPUT_TYPE.NUMBER,
			validations: [{rule: 'required'}]
		}
	];
};

/**
 * Main validation schema for the Assessment Builder form.
 * Used with useZodForm to generate Zod validations.
 */
export const getAssessmentBuilderValidationsSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => {
	return [
		...getBasicDetailsSchemas({t}),
		{
			inputType: INPUT_TYPE.COMPOSITE,
			name: 'questions',
			children: [
				...getQuestionDetailsInputsSchemas({t}),
				{
					inputType: INPUT_TYPE.DROPDOWN,
					name: 'input_definition.type',
					validations: [{rule: 'required'}]
				},
				{
					...getSingleChoiceSchema({t})
				}
			]
		}
	];
};

export const getBasicDetailsSchemas = ({t}: {t: ITranslateFunction}): InputSchema[] => {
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
			min: 1,
			max: DURATION_LIMIT,
			validations: [{rule: 'required'}]
		},
		{
			name: 'score',
			inputType: INPUT_TYPE.NUMBER,
			label: t('score'),
			min: 1,
			validations: [{rule: 'required'}, {rule: 'min', value: 1}]
		},
		{
			name: 'pass_score',
			inputType: INPUT_TYPE.NUMBER,
			label: t('pass_score'),
			min: 1,
			max: MAX_QUESTION_WEIGHT,
			validations: [{rule: 'required'}, {rule: 'min', value: 0}]
		},
		{
			name: 'description',
			inputType: INPUT_TYPE.TEXT_AREA,
			label: t('description'),
			resize: 'vertical'
		}
	];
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

export const getSingleChoiceSchema = ({t}: {t: ITranslateFunction}): InputSchema => {
	return {
		inputType: INPUT_TYPE.COMPOSITE,
		name: 'input_definition.options',
		validations: [{rule: 'required', message: t('options_required')}],
		children: [
			{
				name: 'option',
				placeholder: t('enter'),
				inputType: INPUT_TYPE.TEXT_AREA,
				resize: 'vertical',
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
