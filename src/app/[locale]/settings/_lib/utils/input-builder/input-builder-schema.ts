import {INPUT_TYPE, TEXT_LIMIT, VALIDATION_RULES} from '@bloovo/web-core/constants';
import {IKbOption, InputSchema} from '@bloovo/web-core/ui';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {IInputBuilderSchema} from '@settings/_lib/models/input-builder/input-builder.interface';
import {getPrefixedFieldName} from '@settings/_lib/utils/input-builder/input-builder.utils';
import {stringArrayToKbOptions} from '@bloovo/web-core/utils';
import {INPUT_BUILDER_UPLOAD_ACCEPTED_FILES} from '@settings/_lib/constants/input-builder/input-builder.constants';
import {LOOKUPS} from '@settings/_lib/constants/lookups.constant';

/**
 * Creates and returns an `InputSchema` for a dropdown component that allows selecting an input type.
 *
 * @param {ITranslateFunction} params.t - The translation function used for labels.
 * @param {IKbOption[]} [params.defaultOptions] - An optional array of `IKbOption` to populate the dropdown. If not provided, it defaults to `InputBuilderTypes`.
 * @returns {InputSchema} An `InputSchema` object configured for a dropdown input.
 */
export const getInputTypeDropdownSchema = ({
	t,
	defaultOptions,
	fieldNamePrefix
}: {
	t: ITranslateFunction;
	defaultOptions: IKbOption[];
	fieldNamePrefix?: string;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.DROPDOWN,
		label: t('input_type'),
		name: getPrefixedFieldName('type', fieldNamePrefix),
		searchable: false,
		clearable: false,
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
export const getChoicesListSchema = ({t}: {t: ITranslateFunction}): InputSchema => {
	return {
		inputType: INPUT_TYPE.COMPOSITE,
		name: 'options',
		children: [
			{
				name: 'option',
				inputType: INPUT_TYPE.TEXT_AREA,
				placeholder: t('enter'),
				resize: 'vertical',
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
	t,
	fieldNamePrefix
}: {
	name?: string;
	t: ITranslateFunction;
	fieldNamePrefix?: string;
}): InputSchema => {
	return {
		name: getPrefixedFieldName(name, fieldNamePrefix),
		label: t('label'),
		inputType: INPUT_TYPE.TEXT_AREA,
		validations: [{rule: 'required'}]
	};
};

export const getPlaceholderSchema = ({
	t,
	fieldNamePrefix
}: {
	t: ITranslateFunction;
	fieldNamePrefix?: string;
}): InputSchema => {
	return {
		name: getPrefixedFieldName('placeholder', fieldNamePrefix),
		label: t('placeholder'),
		inputType: INPUT_TYPE.TEXT,
		textLimit: 1000,
		validations: [{rule: VALIDATION_RULES.MAX, value: TEXT_LIMIT}]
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
		getPatternSchema({t}),
		getPlaceholderSchema({t}),
		getChoicesListSchema({t}),
		getInputTypeDropdownSchema({
			t,
			defaultOptions: []
		}),
		...(schemas || [])
	];
};

export const getIsRequiredSchema = ({
	t,
	fieldNamePrefix
}: {
	t: ITranslateFunction;
	fieldNamePrefix?: string;
}): InputSchema => {
	return {
		name: getPrefixedFieldName('validations.exists', fieldNamePrefix),
		label: t('is_required'),
		inputType: INPUT_TYPE.SWITCH
	};
};

export const getNumberSchema = ({
	t,
	fieldNamePrefix
}: {
	t: ITranslateFunction;
	fieldNamePrefix?: string;
}): InputSchema => {
	return {
		name: getPrefixedFieldName('validations.isFloat', fieldNamePrefix),
		label: t('number'),
		inputType: INPUT_TYPE.SWITCH
	};
};

export const getIsUniqueSchema = ({
	t,
	fieldNamePrefix
}: {
	t: ITranslateFunction;
	fieldNamePrefix?: string;
}): InputSchema => {
	return {
		name: getPrefixedFieldName('validations.isUnique', fieldNamePrefix),
		label: t('is_unique'),
		inputType: INPUT_TYPE.SWITCH
	};
};

export const getIsEmailSchema = ({
	t,
	fieldNamePrefix
}: {
	t: ITranslateFunction;
	fieldNamePrefix?: string;
}): InputSchema => {
	return {
		name: getPrefixedFieldName('validations.isEmail', fieldNamePrefix),
		label: t('email'),
		inputType: INPUT_TYPE.SWITCH
	};
};

export const getVerticalSchema = ({
	t,
	fieldNamePrefix
}: {
	t: ITranslateFunction;
	fieldNamePrefix?: string;
}): InputSchema => {
	return {
		name: getPrefixedFieldName('config.vertical', fieldNamePrefix),
		label: t('vertical'),
		inputType: INPUT_TYPE.SWITCH
	};
};

export const getMinMaxLengthSchema = ({
	t,
	fieldNamePrefix
}: {
	t: ITranslateFunction;
	fieldNamePrefix?: string;
}): InputSchema => {
	return {
		label: t('length_min_max'),
		name: getPrefixedFieldName('validations.lengthMinMax', fieldNamePrefix),
		inputType: INPUT_TYPE.SWITCH
	};
};

export const getSliderInputSchema = ({
	t,
	fieldNamePrefix
}: {
	t: ITranslateFunction;
	fieldNamePrefix?: string;
}): InputSchema => {
	return {
		label: t('length_min_max'),
		name: getPrefixedFieldName('validations.lengthMinMaxSlider', fieldNamePrefix),
		inputType: INPUT_TYPE.RANGE_SLIDER,
		showRangeNumberInput: true,
		max: 1000
	};
};

export const getPatternSchema = ({
	t,
	fieldNamePrefix
}: {
	t: ITranslateFunction;
	fieldNamePrefix?: string;
}): InputSchema => {
	return {
		label: t('pattern'),
		name: getPrefixedFieldName('validations.pattern', fieldNamePrefix),
		inputType: INPUT_TYPE.TEXT,
		textLimit: 1000,
		validations: [{rule: VALIDATION_RULES.MAX, value: TEXT_LIMIT}]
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

export const getDropdownValuesSchema = ({
	t,
	fieldNamePrefix
}: {
	t: ITranslateFunction;
	fieldNamePrefix?: string;
}): InputSchema => {
	return {
		name: getPrefixedFieldName('dropdown_values_key', fieldNamePrefix),
		label: t('dropdown_values'),
		inputType: INPUT_TYPE.DROPDOWN,
		options: () => {
			const dropDownList = Object.values(LOOKUPS);

			return dropDownList.map((item) => ({
				id: item,
				value: item,
				label: t(item)
			}));
		},
		SWRConfig,
		searchable: false,
		validations: [{rule: 'required'}]
	};
};

export const getAcceptedFilesDropdownSchema = ({
	t,
	fieldNamePrefix
}: {
	t: ITranslateFunction;
	fieldNamePrefix?: string;
}): InputSchema => {
	return {
		name: getPrefixedFieldName('validations.isIn', fieldNamePrefix),
		label: t('accepted_files'),
		inputType: INPUT_TYPE.DROPDOWN,
		multiple: true,
		SWRConfig,
		searchable: false,
		multiselect: true,
		options: () =>
			stringArrayToKbOptions({
				values: INPUT_BUILDER_UPLOAD_ACCEPTED_FILES
			})
	};
};

export const getMinDateSchema = ({
	t,
	fieldNamePrefix
}: {
	t: ITranslateFunction;
	fieldNamePrefix?: string;
}): InputSchema => {
	return {
		name: getPrefixedFieldName('validations.min_date', fieldNamePrefix),
		label: t('min_date_today'),
		inputType: INPUT_TYPE.SWITCH
	};
};

export const getMaxDateSchema = ({
	t,
	fieldNamePrefix
}: {
	t: ITranslateFunction;
	fieldNamePrefix?: string;
}): InputSchema => {
	return {
		name: getPrefixedFieldName('validations.max_date', fieldNamePrefix),
		label: t('max_date_today'),
		inputType: INPUT_TYPE.SWITCH
	};
};

export const getIsBirthDateSchema = ({
	t,
	fieldNamePrefix
}: {
	t: ITranslateFunction;
	fieldNamePrefix?: string;
}): InputSchema => {
	return {
		name: getPrefixedFieldName('config.is_birth_date', fieldNamePrefix),
		label: t('is_birth_date'),
		inputType: INPUT_TYPE.SWITCH
	};
};

export const getMinimumAgeSchema = ({
	t,
	fieldNamePrefix
}: {
	t: ITranslateFunction;
	fieldNamePrefix?: string;
}): InputSchema => {
	return {
		name: getPrefixedFieldName('validations.minAge', fieldNamePrefix),
		label: t('minimum_age'),
		inputType: INPUT_TYPE.NUMBER,
		min: 0,
		validations: [{rule: 'required'}]
	};
};

export const getMultipleSchema = ({
	t,
	fieldNamePrefix
}: {
	t: ITranslateFunction;
	fieldNamePrefix?: string;
}): InputSchema => {
	return {
		name: getPrefixedFieldName('multiple', fieldNamePrefix),
		label: t('multiple'),
		inputType: INPUT_TYPE.SWITCH
	};
};

export const getInputBuilderTranslatedLabelInputSchema = ({
	name,
	label,
	required,
	fieldNamePrefix
}: {
	name: string;
	label?: string;
	required: boolean;
	fieldNamePrefix?: string;
}): InputSchema => {
	return {
		name: getPrefixedFieldName(name, fieldNamePrefix),
		...(label && {label}),
		inputType: INPUT_TYPE.TEXT,
		textLimit: 1000,
		validations: [
			{rule: VALIDATION_RULES.MAX, value: TEXT_LIMIT},
			...(required ? [{rule: VALIDATION_RULES.REQUIRED}] : [])
		]
	};
};
