import {useMemo} from 'react';
import {useTranslations} from 'next-intl';
import {
	IUseHiringProgramFormulaComparisonValuesProps,
	IUseHiringProgramFormulaComparisonValuesReturn
} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {getFormulaComparisonValuesSchema} from '@settings/_lib/utils/hiring-programs/hiring-program.schema';
import {useHiringProgramFormulaComparisonValuesEffectiveField} from './use-hiring-program-formula-comparison-values-effective-field';
import {useHiringProgramFormulaComparisonValuesVisibility} from './use-hiring-program-formula-comparison-values-visibility';
import {useHiringProgramFormulaComparisonValuesOptions} from './use-hiring-program-formula-comparison-values-options';

/**
 * Hook for managing comparison values input
 *
 * @description Main composition hook that combines:
 * - `useHiringProgramFormulaComparisonValuesEffectiveField` - Resolves effective field
 * - `useHiringProgramFormulaComparisonValuesVisibility` - Determines visibility
 * - `useHiringProgramFormulaComparisonValuesOptions` - Builds options configuration
 *
 * ## Visibility Rules
 *
 * | Condition | Show? |
 * |-----------|-------|
 * | No field selected | No |
 * | Composite, no sub-field selected | No |
 * | relation === '$hasValue' | No |
 * | compare_from_job_post === true | No |
 * | All conditions pass | Yes |
 *
 * ## Options Source by Field Type
 *
 * | Field Type | Options Source | API Call? |
 * |------------|----------------|-----------|
 * | dropdown_values | API (based on dropdown_values_key) | Yes |
 * | dropdown_list | field.options[] (already loaded) | No |
 * | text_input, date, Number | Free text (no options) | No |
 *
 * @param formulaFieldIndex - Index of the formula item in the matching_formula array
 * @param jobseekerFields - List of available jobseeker fields
 * @returns showComparisonValues - Whether to render the input
 * @returns comparisonValuesSchema - Schema for the multi-select input
 * @returns inputKey - Unique key for the input (for React key prop)
 */
export const useHiringProgramFormulaComparisonValues = ({
	namePrefix,
	jobseekerFields
}: IUseHiringProgramFormulaComparisonValuesProps): IUseHiringProgramFormulaComparisonValuesReturn => {
	const t = useTranslations('hiring_program');

	// Step 1: Resolve effective field (handles composite vs non-composite logic)
	const {effectiveField, effectiveFieldType, effectiveFieldOptions, dropdownValuesKey} =
		useHiringProgramFormulaComparisonValuesEffectiveField({
			namePrefix,
			jobseekerFields
		});

	// Step 2: Determine visibility
	const {showComparisonValues} = useHiringProgramFormulaComparisonValuesVisibility({
		namePrefix,
		effectiveField
	});

	// Step 3: Build options configuration
	const {staticOptions, dropdownConfig, isCreatable, optionsTransformer} =
		useHiringProgramFormulaComparisonValuesOptions({
			effectiveFieldType,
			effectiveFieldOptions,
			dropdownValuesKey
		});

	// Step 4: Build schema
	const comparisonValuesSchema = useMemo(
		() =>
			getFormulaComparisonValuesSchema({
				t,
				namePrefix,
				options: staticOptions,
				isCreatable,
				dropdownConfig,
				optionsTransformer
			}),
		[namePrefix, staticOptions, isCreatable, dropdownConfig, optionsTransformer]
	);

	return {
		showComparisonValues,
		comparisonValuesSchema,
		inputKey: effectiveField?.key || ''
	};
};
