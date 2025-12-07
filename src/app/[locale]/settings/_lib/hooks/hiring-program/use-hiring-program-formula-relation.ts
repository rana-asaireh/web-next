import {useEffect, useMemo} from 'react';
import {useFormContext, useWatch} from 'react-hook-form';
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
 * @param formulaFieldIndex - Index of the formula item in the matching_formula array
 * @param jobseekerFields - List of available jobseeker fields
 * @returns relationSchema - Schema for the relation dropdown
 */
export const useHiringProgramFormulaRelation = ({
	namePrefix,
	jobseekerFields
}: IUseHiringProgramFormulaRelationProps): IUseHiringProgramFormulaRelationReturn => {
	const t = useTranslations('hiring_program');
	const {control, setValue} = useFormContext<IHiringProgramFormData>();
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

	// Watch: current relation value (for conditional reset)
	const relationValue = useWatch({
		control,
		name: `${namePrefix}.relation`
	});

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
		if (!isHasValueRelation(relationValue)) {
			setValue(`${namePrefix}.relation`, ''); // Reset relation only if !== $hasValue
		}
		setValue(`${namePrefix}.value`, []); // Always reset comparison values
	};

	// Reset: when main field changes (skip initial mount)
	useEffect(() => {
		resetRelationAndValue(); // Trigger reset
	}, [fieldValue]);

	// Reset: when sub-field changes for composite fields (skip initial mount)
	useEffect(() => {
		resetRelationAndValue();
	}, [isComposite, subFieldValue]);

	return {
		relationSchema
	};
};
