import {useMemo} from 'react';
import {useFormContext, useWatch} from 'react-hook-form';
import {
	IHiringProgramFormData,
	IJobseekerFieldChild,
	IUseHiringProgramFormulaComparisonValuesEffectiveFieldProps,
	IUseHiringProgramFormulaComparisonValuesEffectiveFieldReturn
} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {
	findFieldById,
	findSubFieldByKey,
	isCompositeType
} from '@settings/_lib/utils/hiring-programs/hiring-program.utils';

/**
 * Hook for resolving the effective field for comparison values
 *
 * @description Determines which field to use for comparison based on composite vs non-composite logic.
 * For composite fields (e.g., "Work Experience"), the effective field is the selected sub-field.
 * For non-composite fields (e.g., "Skills"), the effective field is the main field itself.
 *
 * ## Scenarios
 *
 * | Main Field Type | Sub-field Selected? | Effective Field | Result |
 * |-----------------|---------------------|-----------------|--------|
 * | None selected | N/A | null | No field to compare |
 * | Non-composite (e.g., "Skills") | N/A | Main field | Use main field directly |
 * | Composite (e.g., "Work Experience") | No | null | Waiting for sub-field |
 * | Composite | Yes (e.g., "Job Title") | Sub-field | Use sub-field |
 *
 * @example
 * // Scenario: User selects "Skills" (dropdown_values)
 * effectiveField = Skills field
 * effectiveFieldType = "dropdown_values"
 * dropdownValuesKey = "skills" → triggers API call
 *
 * @example
 * // Scenario: User selects "Education History" → "Degree Level" sub-field
 * effectiveField = Degree Level sub-field (not Education History)
 * effectiveFieldType = "dropdown_list"
 * effectiveFieldOptions = [{_id: "1", option: "Bachelor"}, ...]
 *
 * @param formulaFieldIndex - Index of the formula item in the matching_formula array
 * @param jobseekerFields - List of available jobseeker fields
 * @returns effectiveField - The resolved field object (main or sub-field)
 * @returns effectiveFieldType - The field type (dropdown_values, text_input, etc.)
 * @returns effectiveFieldOptions - Static options if dropdown_list type
 * @returns dropdownValuesKey - API key if dropdown_values type
 */
export const useHiringProgramFormulaComparisonValuesEffectiveField = ({
	namePrefix,
	jobseekerFields
}: IUseHiringProgramFormulaComparisonValuesEffectiveFieldProps): IUseHiringProgramFormulaComparisonValuesEffectiveFieldReturn => {
	const {control} = useFormContext<IHiringProgramFormData>();

	// Watch: main field selection
	const fieldValue = useWatch({
		control,
		name: `${namePrefix}.field`
	});

	// Watch: sub-field selection (for composite fields)
	const subFieldValue = useWatch({
		control,
		name: `${namePrefix}.sub_field`
	});

	// Resolve effective field based on composite vs non-composite logic
	const effectiveFieldData = useMemo(() => {
		// Find the main field selected by the user
		const selectedField = findFieldById(jobseekerFields, fieldValue);

		// Scenario 1: No field selected yet
		// → Return null for all properties
		if (!selectedField) {
			return {
				effectiveField: null,
				effectiveFieldType: undefined,
				effectiveFieldOptions: undefined,
				dropdownValuesKey: undefined
			};
		}

		// Check if the selected main field is composite (has children/sub-fields)
		const isComposite = isCompositeType(selectedField);

		// Scenario 2: Composite field selected (e.g., "Work Experience", "Education History")
		// → Must use the selected sub-field, not the parent composite field
		// → The effective field is the child (e.g., "Company Name", "Degree Level")
		if (isComposite) {
			const selectedSubField = findSubFieldByKey(selectedField, subFieldValue || '');

			// If sub-field found: use its properties
			// If no sub-field selected yet: selectedSubField will be undefined/null
			return {
				effectiveField: selectedSubField as IJobseekerFieldChild | null,
				effectiveFieldType: selectedSubField?.type, // e.g., 'dropdown_values', 'text_input'
				effectiveFieldOptions: selectedSubField?.options, // Static options if dropdown_list
				dropdownValuesKey: selectedSubField?.dropdown_values_key // API key if dropdown_values
			};
		}

		// Scenario 3: Non-composite field selected (e.g., "First Name", "Age", "Skills")
		// → Use the main field directly, no sub-field involved
		return {
			effectiveField: selectedField,
			effectiveFieldType: selectedField.type, // e.g., 'text_input', 'dropdown_values', 'date'
			effectiveFieldOptions: selectedField.options, // Static options if dropdown_list
			dropdownValuesKey: selectedField.dropdown_values_key // API key if dropdown_values (e.g., 'skills')
		};
	}, [jobseekerFields, fieldValue, subFieldValue]);

	return effectiveFieldData;
};
