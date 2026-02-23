import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbOption} from '@bloovo/web-core/ui';
import {FieldValues} from 'react-hook-form';

/**
 * Helper function to check if a nested field exists in the data object.
 * This function handles both flat field names (e.g., "label") and nested field names (e.g., "validations.minAge").
 *
 * @param data - The form data object to search in
 * @param fieldPath - The field path to check, can be nested using dot notation
 * @returns true if the field exists in the data object, false otherwise
 *
 * @example
 * // For flat fields:
 * hasNestedField({label: "test"}, "label") // returns true
 *
 * // For nested fields:
 * hasNestedField({validations: {minAge: 18}}, "validations.minAge") // returns true
 * hasNestedField({validations: {}}, "validations.minAge") // returns false
 */
export const hasNestedField = ({data, fieldPath}: {data: Record<string, FieldValues>; fieldPath: string}): boolean => {
	// Handle flat field names (no dot notation)
	if (!fieldPath.includes('.')) {
		return Object.keys(data).includes(fieldPath);
	}

	// Handle nested field names by traversing the object path
	const pathSegments = fieldPath.split('.');
	let current = data;

	for (const segment of pathSegments) {
		if (current && typeof current === 'object' && segment in current) {
			current = current[segment];
		} else {
			return false;
		}
	}

	return true;
};

export const getLanguagesAndSkillsLevelsOptions = ({t}: {t: ITranslateFunction}): IKbOption[] => {
	return [
		{id: 'beginner', value: 'beginner', label: t('beginner')},
		{id: 'intermediate', value: 'intermediate', label: t('intermediate')},
		{id: 'expert', value: 'expert', label: t('expert')}
	];
};
