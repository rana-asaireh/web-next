import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {IKbOption, InputSchema} from '@bloovo/web-core/ui';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {IInputBuilderSchema} from '../models/input-builder/input-builder.interface';

/**
 * Creates and returns an `InputSchema` for a dropdown component that allows selecting an input type.
 *
 * @param {ITranslateFunction} params.t - The translation function used for labels.
 * @param {IKbOption[]} [params.defaultOptions] - An optional array of `IKbOption` to populate the dropdown. If not provided, it defaults to `InputBuilderTypes`.
 * @returns {InputSchema} An `InputSchema` object configured for a dropdown input.
 */
export const getInputTypeDropdownSchema = ({
	t,
	defaultOptions
}: {
	t: ITranslateFunction;
	defaultOptions: IKbOption[];
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.DROPDOWN,
		label: t('input_type'),
		name: 'type',
		searchable: false,
		SWRConfig,
		validations: [{rule: 'required'}],
		options: () => defaultOptions
	};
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
		name: 'options',
		children: [
			{
				name: 'option',
				inputType: INPUT_TYPE.TEXT_AREA,
				validations: [{rule: 'required'}]
			},
			{
				name: 'with_comment',
				label: t('with_comment'),
				inputType: INPUT_TYPE.SWITCH,
				size: 'xs'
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
export const getInputBuilderLabelInputSchema = ({
	name = 'label',
	t
}: {
	name?: string;
	t: ITranslateFunction;
}): InputSchema => {
	return {
		name,
		label: t('label'),
		inputType: INPUT_TYPE.TEXT_AREA,
		validations: [{rule: 'required'}]
	};
};

export const getPlaceholderSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => {
	return {
		name: 'placeholder',
		label: t('placeholder'),
		inputType: INPUT_TYPE.TEXT
	};
};

/**
 * This util function aggregates a list of `InputSchema` objects that require validation rules.
 * There are already built-in validations for `label`, `choicesList`, and `inputTypeDropdown`
 * because they are required fields in all input builders.
 *
 * You can also pass additional schemas to be included in the returned list
 * by using the `schemas` parameter to append the schemas that need validations.
 *
 * @param {ITranslateFunction} params.t - The translation function passed to schema generators.
 * @param {InputSchema[]} [params.schemas=[]] - An optional array of additional schemas to include in the list.
 * @returns {InputSchema[]} An array of `InputSchema` objects that are configured with validation rules.
 *
 * @example
 * getInputBuilderSchemasThatNeedValidations({
 *   t,
 *   schemas: [getDescriptionInputSchema({ t }), getPlaceholderInputSchema({ t })]
 * });
 */
export const getInputBuilderSchemasThatNeedValidations = ({
	t,
	schemas
}: {
	t: ITranslateFunction;
	schemas?: InputSchema[];
}): InputSchema[] => {
	return [
		getInputBuilderLabelInputSchema({t}),
		getChoicesListSchema({t}),
		getInputTypeDropdownSchema({
			t,
			defaultOptions: []
		}),
		...(schemas || [])
	];
};

export const getIsRequiredSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => {
	return {
		name: 'validations.exists',
		label: t('is_required'),
		inputType: INPUT_TYPE.SWITCH
	};
};

export const getNumberSchema = ({t}: {t: ITranslateFunction}): InputSchema => {
	return {
		name: 'validations.isFloat',
		label: t('number'),
		inputType: INPUT_TYPE.SWITCH
	};
};

export const getIsUniqueSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => {
	return {
		name: 'validations.isUnique',
		label: t('is_unique'),
		inputType: INPUT_TYPE.SWITCH
	};
};

export const getIsEmailSchema = ({t}: {t: ITranslateFunction}): InputSchema => {
	return {
		name: 'validations.isEmail',
		label: t('email'),
		inputType: INPUT_TYPE.SWITCH
	};
};

export const getVerticalSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => {
	return {
		name: 'vertical',
		label: t('vertical'),
		inputType: INPUT_TYPE.SWITCH
	};
};

export const getMinMaxLengthSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => {
	return {
		label: t('length_min_max'),
		name: 'lengthMinMax',
		inputType: INPUT_TYPE.SWITCH
	};
};

export const getSliderInputSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => {
	return {
		label: t('length_min_max'),
		name: 'lengthMinMaxslider',
		inputType: INPUT_TYPE.RANGE_SLIDER,
		showRangeNumberInput: true
	};
};

export const getPatternSchema = ({t}: {t: ITranslateFunction}): InputSchema => {
	return {
		label: t('pattern'),
		name: 'validations.pattern',
		inputType: INPUT_TYPE.TEXT
	};
};

export const getOptionsFromInputBuilderSchema = ({
	inputBuilderSchema,
	t
}: {
	inputBuilderSchema: IInputBuilderSchema;
	t: ITranslateFunction;
}): IKbOption[] => {
	return Object.keys(inputBuilderSchema).map((key) => ({
		id: key,
		value: key,
		label: t(key)
	}));
};
