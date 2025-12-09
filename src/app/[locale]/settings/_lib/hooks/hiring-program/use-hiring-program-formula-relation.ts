import {useEffect, useMemo} from 'react';
import {useFormContext} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {
	IHiringProgramFormData,
	IUseHiringProgramFormulaRelationProps,
	IUseHiringProgramFormulaRelationReturn
} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {getFormulaRelationDropdownSchema} from '@settings/_lib/utils/hiring-programs/hiring-program.schema';
import {
	findFieldById,
	findSubFieldByKey,
	getFieldTypeInfo,
	getRelationOptions,
	getSubFieldTypeInfo,
	isCompositeType,
	isHasValueRelation,
	shouldShowExtendedRelations
} from '@settings/_lib/utils/hiring-programs/hiring-program.utils';

/**
 * Hook for managing relation input options and reset behavior
 *
 * @description Handles the relation dropdown in the matching formula with dynamic options
 * based on the selected field/sub-field type
 *
 * ## Scenarios - Options
 *
 * | Scenario | Options |
 * |----------|---------|
 * | No field selected | Default: [$hasValue] only |
 * | Composite field, no sub-field selected | Default: [$hasValue] only |
 * | Text / Regular Dropdown / Choices | Base: [=, $hasValue] |
 * | Numbers (isFloat) | Extended: [<, >, =, $hasValue, >=, <=] |
 * | Dates | Extended: [<, >, =, $hasValue, >=, <=] |
 * | Ordered Dropdowns (education_levels, experience_levels ) | Extended: [<, >, =, $hasValue, >=, <=] |
 *
 * ## Scenarios - Reset Behavior
 *
 * | When | Reset Relation | Reset Value |
 * |------|----------------|-------------|
 * | Main field changes | Only if relation !== $hasValue | Always |
 * | Sub-field changes (composite) | Only if relation !== $hasValue | Always |
 *
 * @param namePrefix - Name prefix for the formula item
 * @param formulaFieldIndex - Index of the formula item in the matching_formula array
 * @param jobseekerFields - List of available jobseeker fields
 * @param fieldValue - Watched field value from parent
 * @param subFieldValue - Watched sub-field value from parent
 * @returns relationSchema - Schema for the relation dropdown
 */
export const useHiringProgramFormulaRelation = ({
	namePrefix,
	formulaFieldIndex,
	jobseekerFields,
	fieldValue,
	subFieldValue
}: IUseHiringProgramFormulaRelationProps & {
	fieldValue?: string;
	subFieldValue?: string;
}): IUseHiringProgramFormulaRelationReturn => {
	const t = useTranslations('hiring_program');
	const {formState, getValues, setValue} = useFormContext<IHiringProgramFormData>();

	// Derive: field, composite check, and sub-field in one memo
	const {selectedField, isComposite, selectedSubField} = useMemo(() => {
		const field = findFieldById(jobseekerFields, fieldValue); // Find field by ID
		const isComposite = isCompositeType(field); // Check if type === 'composite'
		const subField = isComposite ? findSubFieldByKey(field, subFieldValue || '') : undefined; // Find sub-field if composite

		return {selectedField: field, isComposite, selectedSubField: subField};
	}, [jobseekerFields, fieldValue, subFieldValue]);

	// Derive: field selection state and extended relations flag
	const {hasFieldSelected, showExtendedRelations} = useMemo(() => {
		// Scenario: No field = false, Composite without sub-field = false, Otherwise = true
		const hasFieldSelected = selectedField ? (isComposite ? !!selectedSubField : true) : false;

		// Get type info from active field (sub-field for composite, main field otherwise)
		const fieldType =
			isComposite && selectedSubField
				? getSubFieldTypeInfo(selectedSubField) // Use sub-field type for composite
				: getFieldTypeInfo(selectedField); // Use main field type

		return {
			hasFieldSelected,
			showExtendedRelations: shouldShowExtendedRelations(fieldType) // Numbers, dates, ordered dropdowns
		};
	}, [selectedField, isComposite, selectedSubField]);

	// Derive: relation options based on field state
	const relationOptions = useMemo(() => {
		if (!hasFieldSelected) {
			return getRelationOptions({t, showExtended: false, showDefaultOnly: true}); // Default: $hasValue only
		}

		return getRelationOptions({t, showExtended: showExtendedRelations}); // Base or Extended options
	}, [t, hasFieldSelected, showExtendedRelations]);

	// Build dropdown schema with current options
	const relationSchema = useMemo(
		() =>
			getFormulaRelationDropdownSchema({
				t,
				namePrefix,
				options: relationOptions
			}),
		[namePrefix, relationOptions]
	);

	// Reset helper: clears relation (conditionally) and value (always)
	const resetRelationAndValue = () => {
		const relationValue = getValues(`${namePrefix}.relation`);
		if (!isHasValueRelation(relationValue)) {
			setValue(`${namePrefix}.relation`, ''); // Reset relation only if !== $hasValue
		}
		setValue(`${namePrefix}.value`, []); // Always reset comparison values
	};

	// Reset: when sub-field or field changes (skip initial mount)
	useEffect(() => {
		const dirtyFields = formState.dirtyFields?.matching_formula?.[formulaFieldIndex];
		if (!dirtyFields?.sub_field && !dirtyFields?.field) return;
		resetRelationAndValue();
	}, [fieldValue, isComposite, subFieldValue, formulaFieldIndex]);

	return {
		relationSchema
	};
};
