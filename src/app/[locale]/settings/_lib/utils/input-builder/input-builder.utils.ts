import {
	IInputBuilderData,
	IInputBuilderFormPayload
} from '@settings/_lib/models/input-builder/input-builder.interface';
import {InputBuilderTypes} from '@settings/_lib/constants/input-builder/input-builder.constants';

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
 * Generates a unique key for the input builder item based on its label, type, and configuration.
 *
 * The generation logic handles the following specific cases:
 * 1. **Standard Case**: Combines Label + Type.
 *    - Example: Label "User Name", Type "text_input" -> `_user_name_text_input`
 * 2. **Float Number Case**: If Type is `text_input` AND `isFloat` is true, appends `_float`.
 *    - Example: Label "Salary", Type "text_input", isFloat=true -> `_salary_text_input_float`
 * 3. **Multiple Dropdown Case**: If Type is `dropdown_list` AND `multiple` is true, appends `_multiple`.
 *    - Example: Label "Skills", Type "dropdown_list", multiple=true -> `_skills_dropdown_list_multiple`
 * 4. **Cleanup**: Removes any characters that are NOT Arabic letters, English letters, numbers, or underscores.
 *
 * @param {Object} params - The parameters object.
 * @param {IInputBuilderFormPayload} params.inputBuilderItem - The payload containing input configuration.
 * @returns {string} The generated snake_case key.
 */
const generateInputKey = ({
	inputBuilderItem
}: {
	inputBuilderItem: IInputBuilderFormPayload;
}) => {
	const {label, type, multiple} = inputBuilderItem;
	const {isFloat} = inputBuilderItem.validations || {};

	// 1. Construct the raw string
	// Starts with a space so the final key starts with an underscore (e.g., "_label...")
	let rawString = ` ${label} ${type}`;

	// 2. Append modifiers based on specific cases
	if (type === InputBuilderTypes.TEXT_INPUT && isFloat) {
		rawString += ' float';
	} else if (type === InputBuilderTypes.DROPDOWN_LIST && multiple) {
		rawString += ' multiple';
	}

	// 3. Convert to snake_case: Replace spaces with underscores and convert to lowercase
	const snakeCased = rawString.replace(/\s+/g, '_').toLowerCase();

	// 4. Apply Regex Cleanup: Keep only Arabic chars, English chars, Numbers, and Underscores
	return snakeCased.replace(/[^أ-يa-zA-Z0-9_]/g, '');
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
