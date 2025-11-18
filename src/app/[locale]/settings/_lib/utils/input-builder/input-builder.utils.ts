import {
	IInputBuilderData,
	IInputBuilderFormPayload
} from '@settings/_lib/models/input-builder/input-builder.interface';

/**
 * Build lengthMinMax + lengthMinMaxSlider from min/max values
 */
const formatLengthMinMaxDefaultValues = ({
	inputBuilderItem
}: {
	inputBuilderItem: IInputBuilderData;
}) => {
	const {min, max} = inputBuilderItem.validations || {};
	const lengthMinMax = !!(min || max);
	const lengthMinMaxSlider = lengthMinMax
		? [min || 0, max || 1000]
		: undefined;

	return {lengthMinMax, lengthMinMaxSlider};
};

/**
 * Convert date validations where "now" becomes boolean true
 */
const formatDateValidationsDefaultValues = ({
	inputBuilderItem
}: {
	inputBuilderItem: IInputBuilderData;
}) => {
	let {min_date, max_date} = inputBuilderItem.validations || {};

	if (min_date === 'now') min_date = true;
	if (max_date === 'now') max_date = true;

	return {min_date, max_date};
};

/**
 * Format input builder item default values for the form
 */
export const formatInputBuilderItemFormDefaultValue = ({
	inputBuilderItem
}: {
	inputBuilderItem: IInputBuilderData;
}): IInputBuilderFormPayload => {
	const {lengthMinMax, lengthMinMaxSlider} = formatLengthMinMaxDefaultValues({
		inputBuilderItem
	});

	const {min_date, max_date} = formatDateValidationsDefaultValues({
		inputBuilderItem
	});

	return {
		...inputBuilderItem,
		validations: {
			...inputBuilderItem.validations,
			lengthMinMax,
			...(lengthMinMaxSlider ? {lengthMinMaxSlider} : {}),
			min_date,
			max_date
		}
	};
};
/**
 * Generate API key from label + type
 */
const generateInputKey = ({
	inputBuilderItem
}: {
	inputBuilderItem: IInputBuilderFormPayload;
}) => {
	const {label, type} = inputBuilderItem;

	return `_${label.toLowerCase()}_${type}`;
};

/**
 * Convert lengthMinMax form fields back into { min, max } for the API
 */
const formatLengthMinMaxPayload = ({
	inputBuilderItem
}: {
	inputBuilderItem: IInputBuilderFormPayload;
}) => {
	const validations = inputBuilderItem.validations || {};
	const result = {...validations};

	if (validations.lengthMinMax) {
		const [min, max] = validations.lengthMinMaxSlider || [0, 1000];
		result.min = min;
		result.max = max;
	} else {
		delete result.min;
		delete result.max;
	}

	delete result.lengthMinMax;
	delete result.lengthMinMaxSlider;

	return result;
};

/**
 * Convert boolean date fields back to "now" and handle custom_hint for birth date fields
 */
const formatDateValidationsPayload = ({
	inputBuilderItem
}: {
	inputBuilderItem: IInputBuilderFormPayload;
}) => {
	const config = inputBuilderItem.config || {};
	const validations = inputBuilderItem.validations || {};
	const is_birth_date = config.is_birth_date || false;
	const {min_date, max_date, minAge} = validations;

	return {
		dateConfig: {
			...config,
			is_birth_date,
			...(is_birth_date
				? {
					custom_hint: 'fields_list.hint.minimum_age_is',
					custom_hint_variable: minAge || null
				}
				: {custom_hint: undefined, custom_hint_variable: undefined})
		},
		dateValidations: {
			min_date: min_date ? 'now' : undefined,
			max_date: max_date ? 'now' : undefined
		}
	};
};

/**
 * Format data from react-hook-form into API payload
 */
export const formatInputBuilderItemPayload = ({
	inputBuilderItem
}: {
	inputBuilderItem: IInputBuilderFormPayload;
}): IInputBuilderData => {
	const lengthMinMax = formatLengthMinMaxPayload({inputBuilderItem});
	const {dateConfig, dateValidations} = formatDateValidationsPayload({
		inputBuilderItem
	});

	return {
		...inputBuilderItem,
		config: {
			...inputBuilderItem.config,
			...dateConfig
		},
		key: generateInputKey({inputBuilderItem}),
		validations: {
			...inputBuilderItem.validations,
			...lengthMinMax,
			...dateValidations
		}
	};
};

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
