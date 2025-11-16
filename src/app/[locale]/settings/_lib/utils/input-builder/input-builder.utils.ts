import {
	IInputBuilderData,
	IInputBuilderFormPayload
} from '@settings/_lib/models/input-builder/input-builder.interface';

/**
 * Formats an input builder item to be compatible with react-hook-form default values.
 *
 * @param inputBuilderItem - The input builder data object, usually from the API.
 * @returns Formatted input builder item with additional properties for form handling.
 */
export const formatInputBuilderItemFormDefaultValue = ({
	inputBuilderItem
}: {
	inputBuilderItem: IInputBuilderData;
}): IInputBuilderFormPayload => {
	const {validations} = inputBuilderItem;
	const {min, max} = validations || {};
	const lengthMinMax = !!(min || max);
	const lengthMinMaxSlider = lengthMinMax
		? [min || 0, max || 1000]
		: undefined;
	// format 'now' date validations to boolean for form handling
	let {min_date, max_date} = validations || {};
	if (min_date === 'now') min_date = true;
	if (max_date === 'now') max_date = true;

	return {
		...inputBuilderItem,
		validations: {
			...validations,
			lengthMinMax,
			...(lengthMinMaxSlider ? {lengthMinMaxSlider} : {})
		}
	};
};

// format data from react-hook-form to API payload
// removes unnecessary fields used only for form handling
export const formatInputBuilderItemPayload = ({
	inputBuilderItem
}: {
	inputBuilderItem: IInputBuilderFormPayload;
}): IInputBuilderData => {
	const {validations} = inputBuilderItem;
	delete validations.lengthMinMax;
	delete validations.lengthMinMaxSlider;
	let {min_date, max_date} = validations;
	if (min_date) min_date = 'now';
	if (max_date) max_date = 'now';

	return {
		...inputBuilderItem,
		validations: {...validations, min_date, max_date}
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
