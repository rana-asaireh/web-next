import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {IKbOption, InputSchema, InputType} from '@bloovo/web-core/ui';
import {INPUT_BUILDER_TYPES} from '@settings/_lib/constants/input-builder/input-builder.constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import InputBuilderChoicesList from '@settings/_lib/components/input-builder/input-builder-choices-list';
import InputBuilderValidations from '@settings/_lib/components/input-builder/input-builder-validations';
import InputBuilderValidationLengthMinMax from '@settings/_lib/components/input-builder/input-builder-validation-length-min-max';
import InputBuilderValidationPattern from '@settings/_lib/components/input-builder/input-builder-validation-pattern';
import InputBuilderValidationNumber from '@settings/_lib/components/input-builder/input-builder-validation-number';
import InputBuilderValidationEmail from '@settings/_lib/components/input-builder/input-builder-validation-email';
import {IInputBuilderSchema} from '@settings/_lib/models/input-builder/input-builder.interface';

/**
 * Creates and returns an `InputSchema` for a dropdown component that allows selecting an input type.
 *
 * @param {ITranslateFunction} params.t - The translation function used for labels.
 * @param {IKbOption[]} [params.defaultOptions] - An optional array of `IKbOption` to populate the dropdown. If not provided, it defaults to `INPUT_BUILDER_TYPES`.
 * @returns {InputSchema} An `InputSchema` object configured for a dropdown input.
 */
export const getInputTypeDropdownSchema = ({
	t,
	defaultOptions
}: {
	t: ITranslateFunction;
	defaultOptions?: IKbOption[];
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.DROPDOWN,
		label: t('input_type'),
		name: 'inputType',
		searchable: false,
		SWRConfig,
		validations: [{rule: 'required'}],
		options: () => {
			if (defaultOptions) {
				return defaultOptions;
			}

			return Object.values(INPUT_BUILDER_TYPES).map((type) => ({
				label: t(type),
				value: type,
				id: type
			}));
		}
	};
};

/**
 * Generates a generic `InputSchema` based on the provided parameters.
 * This is a foundational utility for creating various input field configurations.
 *
 * @param {string} [params.label] - The display label for the input field.
 * @param {string} params.name - The unique identifier and form control name for the input.
 * @param {InputType} params.inputType - The type of the input field (e.g., TEXT, DROPDOWN).
 * @param {boolean} [params.required=false] - Specifies if the input field is mandatory.
 * @param {string} [params.placeholder] - The placeholder text to display in the input field.
 * @returns {InputSchema} A configured `InputSchema` object.
 */
export const getInputSchema = ({
	label,
	name,
	inputType,
	required,
	placeholder
}: {
	label?: string;
	name: string;
	inputType: InputType;
	required?: boolean;
	placeholder?: string;
}): InputSchema => {
	const schema: InputSchema = {
		inputType,
		label,
		name,
		placeholder,
		showRangeNumberInput: true,
		showLabelOnHover: false,
		validations: required ? [{rule: 'required'}] : []
	};

	return schema;
};

/**
 * Creates an `InputSchema` for a composite input that represents a list of choices.
 * Each choice includes a label and an optional comment switch.
 *
 * @param {ITranslateFunction} params.t - The translation function for UI labels.
 * @returns {InputSchema} An `InputSchema` configured as a composite field for managing a choices list.
 */
export const getChoicesListSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.COMPOSITE,
		name: 'choicesList',
		children: [
			{
				...getInputSchema({
					name: 'label',
					inputType: INPUT_TYPE.TEXT_AREA,
					required: true,
					placeholder: t('enter')
				})
			},
			{
				...getInputSchema({
					name: 'withComment',
					inputType: INPUT_TYPE.SWITCH,
					label: t('with_comment')
				})
			}
		]
	};
};

/**
 * Generates a standardized `InputSchema` for a required text area input, typically used for labels.
 *
 * @param {string} [params.name='label'] - The name of the input field.
 * @param {ITranslateFunction} params.t - The translation function for the field label.
 * @returns {InputSchema} A configured `InputSchema` for a label text area.
 */
export const getLabelInputSchema = ({
	name = 'label',
	t
}: {
	name?: string;
	t: ITranslateFunction;
}): InputSchema => {
	return getInputSchema({
		name,
		label: t('label'),
		inputType: INPUT_TYPE.TEXT_AREA,
		required: true
	});
};

// Schemas for Question Builder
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
		[INPUT_BUILDER_TYPES.TEXT_INPUT]: () => [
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
						inputSchema: getLabelInputSchema({t})
					},
					{
						inputSchema: getInputSchema({
							name: 'placeholder',
							label: t('placeholder'),
							inputType: INPUT_TYPE.TEXT
						})
					}
				]
			}
		],
		[INPUT_BUILDER_TYPES.SINGLE_CHOICES]: () => [
			{
				baseComponent: InputBuilderValidations
			},
			{
				componentList: [
					{
						inputSchema: getLabelInputSchema({t})
					}
				]
			},
			{
				baseComponent: InputBuilderChoicesList
			}
		],
		[INPUT_BUILDER_TYPES.MULTIPLE_CHOICES]: () => [
			{
				baseComponent: InputBuilderValidations
			},
			{
				componentList: [
					{
						inputSchema: getLabelInputSchema({t})
					}
				]
			},
			{
				baseComponent: InputBuilderChoicesList
			}
		]
	};
};

/**
 * Generates a list of dropdown options (`IKbOption[]`) for the Question Builder's input type selector.
 *
 * @param {ITranslateFunction} params.t - The translation function to localize the option labels.
 * @returns {IKbOption[]} An array of options for the input type dropdown.
 */
export const getInputBuilderdDropDownOptionsForQuestionBuilder = ({
	t
}: {
	t: ITranslateFunction;
}): IKbOption[] => {
	return [
		{
			label: t(INPUT_BUILDER_TYPES.TEXT_INPUT),
			value: INPUT_BUILDER_TYPES.TEXT_INPUT,
			id: INPUT_BUILDER_TYPES.TEXT_INPUT
		},
		{
			label: t(INPUT_BUILDER_TYPES.SINGLE_CHOICES),
			value: INPUT_BUILDER_TYPES.SINGLE_CHOICES,
			id: INPUT_BUILDER_TYPES.SINGLE_CHOICES
		},
		{
			label: t(INPUT_BUILDER_TYPES.MULTIPLE_CHOICES),
			value: INPUT_BUILDER_TYPES.MULTIPLE_CHOICES,
			id: INPUT_BUILDER_TYPES.MULTIPLE_CHOICES
		}
	];
};

/**
 * Aggregates a list of `InputSchema` objects that require validation rules.
 * This is a utility to centralize schema definitions for validation purposes.
 *
 * @param {ITranslateFunction} params.t - The translation function passed to schema generators.
 * @param {InputSchema[]} [params.schemas=[]] - An optional array of additional schemas to include in the list.
 * @returns {InputSchema[]} An array of `InputSchema` objects that are configured with validation rules.
 * @note By default, this includes schemas for `label`, `choicesList`, and `inputTypeDropdown`, all of which are required.
 */
export const getInputBuilderSchemasThatNeedValidations = ({
	t,
	schemas
}: {
	t: ITranslateFunction;
	schemas?: InputSchema[];
}): InputSchema[] => {
	return [
		getLabelInputSchema({t}),
		getChoicesListSchema({t}),
		getInputTypeDropdownSchema({t}),

		...(schemas || [])
	];
};
