import {InputSchema} from '@bloovo/web-core/ui';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IInputBuilderSchema} from '@settings/_lib/models/input-builder/input-builder.interface';
import {InputBuilderTypes} from '@settings/_lib/constants/input-builder/input-builder.constants';
import {getPrefixedFieldName} from '@settings/_lib/utils/input-builder/input-builder.utils';
import AssessmentBuilderSingleChoiceForm from '@settings/_lib/components/assessment-builder/assessment-builder-single-choice-form';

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
			validations: [{rule: 'required'}, {rule: 'min', value: 1}]
		},
		{
			name: getPrefixedFieldName('weight', fieldNamePrefix),
			label: t('question_weight'),
			inputType: INPUT_TYPE.NUMBER,
			validations: [{rule: 'required'}, {rule: 'min', value: 1}]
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
