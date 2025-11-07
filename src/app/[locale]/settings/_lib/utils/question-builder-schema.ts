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
import {InputSchema} from '@bloovo/web-core/ui';
import {INPUT_TYPE} from '@bloovo/web-core/constants';

/**
 * Generates prefixed field name for dynamic questions
 * @param fieldName - Base field name
 * @param prefix - Field name prefix (e.g., "questions.0")
 * @returns Prefixed field name or original if no prefix
 */
export const getPrefixedFieldName = (
	fieldName: string,
	prefix?: string
): string => {
	return prefix ? `${prefix}.${fieldName}` : fieldName;
};

/**
 * Creates input schema with prefixed field names for dynamic questions
 * @param baseSchema - Base input schema
 * @param fieldNamePrefix - Prefix for field names
 * @returns Updated schema with prefixed field names
 */
export const getInputSchemaWithPrefix = (
	baseSchema: InputSchema,
	fieldNamePrefix?: string
): InputSchema => {
	if (!fieldNamePrefix) return baseSchema;

	return {
		...baseSchema,
		name: getPrefixedFieldName(baseSchema.name, fieldNamePrefix),
		children: baseSchema.children?.map((child) =>
			getInputSchemaWithPrefix(child, fieldNamePrefix)
		)
	};
};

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
						inputSchema: getInputSchemaWithPrefix(
							getInputBuilderLabelInputSchema({t}),
							fieldNamePrefix
						)
					},
					{
						inputSchema: getInputSchemaWithPrefix(
							getPlaceholderSchema({t}),
							fieldNamePrefix
						)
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
						inputSchema: getInputSchemaWithPrefix(
							getInputBuilderLabelInputSchema({t}),
							fieldNamePrefix
						)
					}
				]
			},
			{
				baseComponent: InputBuilderChoicesList,
				props: {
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
						inputSchema: getInputSchemaWithPrefix(
							getInputBuilderLabelInputSchema({t}),
							fieldNamePrefix
						)
					}
				]
			},
			{
				baseComponent: InputBuilderChoicesList,
				props: {
					fieldNamePrefix
				}
			}
		]
	};
};

export const getNameInputSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => {
	return {
		label: t('name'),
		inputType: INPUT_TYPE.TEXT,
		name: 'name',
		validations: [{rule: 'required'}]
	};
};
