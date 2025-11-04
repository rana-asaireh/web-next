import {InputBuilderTypes} from '@settings/_lib/constants/input-builder/input-builder.constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import InputBuilderChoicesList from '@settings/_lib/components/input-builder/input-builder-choices-list';
import InputBuilderValidations from '@settings/_lib/components/input-builder/input-builder-validations';
import InputBuilderValidationLengthMinMax from '@settings/_lib/components/input-builder/input-builder-validation-length-min-max';
import InputBuilderValidationPattern from '@settings/_lib/components/input-builder/input-builder-validation-pattern';
import InputBuilderValidationNumber from '@settings/_lib/components/input-builder/input-builder-validation-number';
import InputBuilderValidationEmail from '@settings/_lib/components/input-builder/input-builder-validation-email';
import {IInputBuilderSchema} from '@settings/_lib/models/input-builder/input-builder.interface';
import {
	getInputBuilderLabelInputSchema,
	getPlaceholderSchema
} from '@settings/_lib/utils/input-builder-schema';
import { InputSchema } from '@bloovo/web-core/ui';
import { INPUT_TYPE } from '@bloovo/web-core/constants';

/**
 * Provides a schema mapping for the Question Builder, defining the components and inputs
 * required for different input types like Text, Single Choice, and Multiple Choice.
 *
 * @param {ITranslateFunction} params.t - The translation function for UI labels.
 * @returns {IInputBuilderSchema} A schema object that maps input types to their corresponding component and input configurations.
 */
export const getInputBuilderSchemaFormQuestionBuilder = ({
	t
}: {
	t: ITranslateFunction;
}): IInputBuilderSchema => {
	return {
		[InputBuilderTypes.TEXT_INPUT]: () => [
			{
				baseComponent: InputBuilderValidations,
				componentList: [
					{
						component: InputBuilderValidationEmail
					},
					{
						component: InputBuilderValidationNumber
					},
					{
						component: InputBuilderValidationPattern
					},
					{
						component: InputBuilderValidationLengthMinMax
					}
				]
			},
			{
				componentList: [
					{
						inputSchema: getInputBuilderLabelInputSchema({t})
					},
					{
						inputSchema: getPlaceholderSchema({t})
					}
				]
			}
		],
		[InputBuilderTypes.SINGLE_CHOICES]: () => [
			{
				baseComponent: InputBuilderValidations
			},
			{
				componentList: [
					{
						inputSchema: getInputBuilderLabelInputSchema({t})
					}
				]
			},
			{
				baseComponent: InputBuilderChoicesList
			}
		],
		[InputBuilderTypes.MULTIPLE_CHOICES]: () => [
			{
				baseComponent: InputBuilderValidations
			},
			{
				componentList: [
					{
						inputSchema: getInputBuilderLabelInputSchema({t})
					}
				]
			},
			{
				baseComponent: InputBuilderChoicesList
			}
		]
	};
};


export const getNameInputSchema = ({t}: {t: ITranslateFunction}): InputSchema => {
	return {
		label: t('name'),
		inputType: INPUT_TYPE.TEXT,
		name: 'name',
		validations: [{ rule: 'required' }]
	};
};