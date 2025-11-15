import {
	IInputBuilderData,
	IInputBuilderFormPayload
} from '@settings/_lib/models/input-builder/input-builder.interface';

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

	return {
		...inputBuilderItem,
		validations: {...validations}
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
