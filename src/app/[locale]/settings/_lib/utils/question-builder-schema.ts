import {InputBuilderTypes} from '@settings/_lib/constants/input-builder/input-builder.constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import InputBuilderValidations from '@settings/_lib/components/input-builder/input-builder-validations';
import InputBuilderValidationLengthMinMax from '@settings/_lib/components/input-builder/input-builder-validation-length-min-max';
import InputBuilderValidationPattern from '@settings/_lib/components/input-builder/input-builder-validation-pattern';
import InputBuilderValidationNumber from '@settings/_lib/components/input-builder/input-builder-validation-number';
import InputBuilderValidationEmail from '@settings/_lib/components/input-builder/input-builder-validation-email';
import {IInputBuilderSchema} from '@settings/_lib/models/input-builder/input-builder.interface';
import InputBuilderChoicesForm from '@settings/_lib/components/input-builder/input-builder-choices-form';
import {
	getInputBuilderLabelInputSchema,
	getPlaceholderSchema
} from '@settings/_lib/utils/input-builder/input-builder-schema';

/**
 * Provides a schema mapping for the Question Builder, defining the components and inputs
 * required for different input types like Text, Single Choice, and Multiple Choice.
 *
 * @param {ITranslateFunction} params.t - The translation function for UI labels.
 * @param {string} params.fieldNamePrefix - Optional prefix for field names (e.g., "questions.0")
 * @returns {IInputBuilderSchema} A schema object that maps input types to their corresponding component and input configurations.
 */
export const getInputBuilderSchemaFormQuestionBuilder = ({
	t,
	fieldNamePrefix
}: {
	t: ITranslateFunction;
	fieldNamePrefix?: string;
}): IInputBuilderSchema => {
	return {
		[InputBuilderTypes.TEXT_INPUT]: () => [
			{
				baseComponent: InputBuilderValidations,
				baseComponentProps: {
					fieldNamePrefix
				},
				componentList: [
					{
						component: InputBuilderValidationEmail,
						props: {
							fieldNamePrefix
						}
					},
					{
						component: InputBuilderValidationNumber,
						props: {
							fieldNamePrefix
						}
					},
					{
						component: InputBuilderValidationPattern,
						props: {
							fieldNamePrefix
						}
					},
					{
						component: InputBuilderValidationLengthMinMax,
						props: {
							fieldNamePrefix
						}
					}
				]
			},
			{
				componentList: [
					{
						inputSchema: getInputBuilderLabelInputSchema({
							t,
							fieldNamePrefix
						})
					},
					{
						inputSchema: getPlaceholderSchema({t, fieldNamePrefix})
					}
				]
			}
		],
		[InputBuilderTypes.SINGLE_CHOICES]: () => [
			{
				baseComponent: InputBuilderValidations,
				baseComponentProps: {
					fieldNamePrefix
				}
			},
			{
				componentList: [
					{
						inputSchema: getInputBuilderLabelInputSchema({
							t,
							fieldNamePrefix
						})
					}
				]
			},
			{
				baseComponent: InputBuilderChoicesForm,
				baseComponentProps: {
					fieldNamePrefix
				}
			}
		],
		[InputBuilderTypes.MULTIPLE_CHOICES]: () => [
			{
				baseComponent: InputBuilderValidations,
				baseComponentProps: {
					fieldNamePrefix
				}
			},
			{
				componentList: [
					{
						inputSchema: getInputBuilderLabelInputSchema({
							t,
							fieldNamePrefix
						})
					}
				]
			},
			{
				baseComponent: InputBuilderChoicesForm,
				baseComponentProps: {
					fieldNamePrefix
				}
			}
		]
	};
};
