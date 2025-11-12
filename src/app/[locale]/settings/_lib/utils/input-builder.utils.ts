import {
	IInputBuilderData,
	IInputBuilderFormPayload
} from '../models/input-builder/input-builder.interface';

/**
 * Formats an input builder item to be compatible with react-hook-form default values.
 *
 * @param inputBuilderItem - The input builder data object, usually from the API.
 * @returns Formated input builder item with additional properties for form handling.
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
export const formatInputBuilderItemPayload = ({
	inputBuilderItem
}: {
	inputBuilderItem: IInputBuilderFormPayload;
}): IInputBuilderData => {
	const {validations, label, type} = inputBuilderItem;
	const key = `_${label.toLowerCase()}_${type}`;
	const {lengthMinMax, lengthMinMaxSlider} = validations || {};
	let minMaxData = {};
	if (lengthMinMax) {
		const [min, max] = lengthMinMaxSlider || [0, 1000];
		minMaxData = {min, max};
	} else {
		delete validations.min;
		delete validations.max;
	}
	delete validations.lengthMinMax;
	delete validations.lengthMinMaxSlider;

	return {
		...inputBuilderItem,
		key,
		validations: {...inputBuilderItem.validations, ...minMaxData}
	};
};
