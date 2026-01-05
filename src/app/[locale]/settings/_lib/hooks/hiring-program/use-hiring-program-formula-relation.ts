import {useMemo} from 'react';
import {useFormContext, useWatch} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {useDidUpdate} from '@mantine/hooks';
import {
	IUnifiedFormulaHookProps,
	IGenericFormulaHookReturn,
	IHiringProgramFormData
} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {getFormulaRelationDropdownSchema} from '@settings/_lib/utils/hiring-programs/hiring-program.schema';
import {
	findInputSchemaById,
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
 * based on the selected field/sub-field type. Also handles resetting the relation field
 * when parent fields change.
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
 * ## Reset Behavior
 *
 * The `relation` field is always visible, so it requires manual reset when its dependencies change.
 * Other fields use `shouldUnregister: true` and are automatically cleared when they unmount.
 *
 * | When | Reset Fields |
 * |------|--------------|
 * | `field` changes | `relation` (if !== '$hasValue') |
 * | `sub_field` changes | `relation` (if !== '$hasValue') |
 *
 * @param namePrefix - Name prefix for the formula item
 * @param jobseekerFields - List of available jobseeker fields
 * @returns relationSchema - Schema for the relation dropdown
 */
export const useHiringProgramFormulaRelation = ({
	namePrefix,
	jobseekerFields
}: IUnifiedFormulaHookProps): IGenericFormulaHookReturn => {
	const t = useTranslations('hiring_program');
	const {getValues, setValue} = useFormContext<IHiringProgramFormData>();

	// Watch field and sub_field values
	const [fieldValue, subFieldValue] = useWatch({
		name: [`${namePrefix}.field`, `${namePrefix}.sub_field`]
	});

	// Derive: field, composite check, and sub-field in one memo
	const {selectedField, isComposite, selectedSubField} = useMemo(() => {
		const field = findInputSchemaById(jobseekerFields, fieldValue); // Find field by ID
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

	// Reset: When main field changes, reset relation (if not '$hasValue')
	useDidUpdate(() => {
		const currentRelation = getValues(`${namePrefix}.relation`);
		if (!isHasValueRelation(currentRelation)) {
			setValue(`${namePrefix}.relation`, '');
		}
	}, [fieldValue]);

	// Reset: When sub_field changes, reset relation (if not '$hasValue')
	useDidUpdate(() => {
		if (subFieldValue) {
			const currentRelation = getValues(`${namePrefix}.relation`);
			if (!isHasValueRelation(currentRelation)) {
				setValue(`${namePrefix}.relation`, '');
			}
		}
	}, [subFieldValue]);

	return {
		show: true,
		schema: relationSchema
	};
};
