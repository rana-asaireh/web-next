import {useMemo} from 'react';
import {useTranslations} from 'next-intl';
import {
	IUseHiringProgramFormulaFieldProps,
	IUseHiringProgramFormulaFieldReturn
} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {getCandidateMatchingFormulaFieldSchema} from '@settings/_lib/utils/hiring-programs/hiring-program.schema';
import {
	formatJobseekerFieldsToKbOptions,
} from '@settings/_lib/utils/hiring-programs/hiring-program.utils';

/**
 * Hook for managing the main formula field selection and cascade reset behavior
 *
 * @description Handles the matching formula field dropdown and automatically resets
 * dependent fields (sub_field, relation, value, comparison_order) when the main field changes
 *
 * ## Scenarios - Field Selection
 *
 * | Field | Description |
 * |-------|-------------|
 * | Options | All available jobseeker fields formatted as dropdown options |
 * | Required | Yes - field selection is mandatory |
 * | Searchable | Yes - enables typeahead search |
 *
 * ## Reset Behavior
 *
 * | When | Reset Sub-field | Reset Relation | Reset Value | Reset Comparison Order |
 * |------|----------------|----------------|-------------|------------------------|
 * | Main field changes | Always (empty) | Only if relation !== $hasValue | Always (empty array) | Always (empty) |
 *
 * @param namePrefix - Name prefix for the formula item
 * @param formulaFieldIndex - Index of the formula item in the matching_formula array
 * @param jobseekerFields - List of available jobseeker fields
 * @returns matchingFormulaFieldSchema - Schema for the field dropdown
 */
export const useHiringProgramFormulaField = ({
	namePrefix,
	formulaFieldIndex,
	jobseekerFields
}: IUseHiringProgramFormulaFieldProps): IUseHiringProgramFormulaFieldReturn => {
	const t = useTranslations('hiring_program');

	// Memoize field options from jobseekerFields
	const matchingFormulaFieldOptions = useMemo(() => {
		return formatJobseekerFieldsToKbOptions(jobseekerFields);
	}, [jobseekerFields.length]);

	// Build dropdown schema with current options
	const matchingFormulaFieldSchema = useMemo(
		() =>
			getCandidateMatchingFormulaFieldSchema({
				t,
				formulaFieldIndex,
				options: matchingFormulaFieldOptions
			}),
		[matchingFormulaFieldOptions, formulaFieldIndex]
	);

	return {
		matchingFormulaFieldSchema
	};
};
