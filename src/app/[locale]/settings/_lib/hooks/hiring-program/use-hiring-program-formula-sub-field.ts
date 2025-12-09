import {useEffect, useMemo} from 'react';
import {useFormContext} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {
	IHiringProgramFormData,
	IUseHiringProgramFormulaSubFieldProps,
	IUseHiringProgramFormulaSubFieldReturn
} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {getFormulaSubFieldDropdownSchema} from '@settings/_lib/utils/hiring-programs/hiring-program.schema';
import {
	buildSubFieldOptions,
	findFieldById,
	isCompositeType,
	isHasValueRelation
} from '@settings/_lib/utils/hiring-programs/hiring-program.utils';

/**
 * Hook for managing sub-field input visibility, validation, and options
 *
 * @description Handles the sub-field dropdown for composite fields in the matching formula
 *
 * ## Scenarios
 *
 * | Scenario | Visibility | Required | Options |
 * |----------|------------|----------|---------|
 * | No field selected | Hidden | - | - |
 * | Non-composite field selected | Hidden | - | - |
 * | Composite field selected | Visible | Yes (if relation !== $hasValue) | Children excluding UPLOAD type |
 * | Composite + relation = $hasValue | Visible | No | Children excluding UPLOAD type |
 *
 * ## Reset Behavior
 *
 * | When | Action |
 * |------|--------|
 * | Main field changes | Reset sub_field to empty |
 *
 * @param namePrefix - Name prefix for the formula item
 * @param formulaFieldIndex - Index of the formula item in the matching_formula array
 * @param jobseekerFields - List of available jobseeker fields
 * @param fieldValue - Watched field value from parent
 * @param relationValue - Watched relation value from parent
 * @returns showSubField - Whether to render the sub-field input
 * @returns subFieldSchema - Schema for the sub-field dropdown
 */
export const useHiringProgramFormulaSubField = ({
	namePrefix,
	formulaFieldIndex,
	jobseekerFields,
	fieldValue,
	relationValue
}: IUseHiringProgramFormulaSubFieldProps & {
	fieldValue?: string;
	relationValue?: string;
}): IUseHiringProgramFormulaSubFieldReturn => {
	const t = useTranslations('hiring_program');
	const {formState, setValue} = useFormContext<IHiringProgramFormData>();

	// Find selected field object from ID
	const selectedField = useMemo(() => findFieldById(jobseekerFields, fieldValue), [jobseekerFields, fieldValue]);

	// Scenario: Show only if field type is 'composite'
	const showSubField = isCompositeType(selectedField);

	// Scenario: Required unless relation is '$hasValue'
	const isSubFieldRequired = !isHasValueRelation(relationValue);

	// Scenario: Options from field.children, excluding UPLOAD type
	const subFieldOptions = useMemo(() => buildSubFieldOptions(selectedField), [selectedField]);

	// Build dropdown schema with current options and validation
	const subFieldSchema = useMemo(
		() =>
			getFormulaSubFieldDropdownSchema({
				t,
				namePrefix,
				options: subFieldOptions,
				isRequired: isSubFieldRequired
			}),
		[namePrefix, subFieldOptions, isSubFieldRequired]
	);

	// Reset: Clear sub_field when main field changes
	useEffect(() => {
		const dirtyFields = formState.dirtyFields?.matching_formula?.[formulaFieldIndex];
		if (!dirtyFields?.field || !fieldValue) return;
		setValue(`${namePrefix}.sub_field`, ''); // Reset sub_field
	}, [fieldValue, namePrefix]);

	return {
		showSubField,
		subFieldSchema
	};
};
