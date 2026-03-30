import {useMemo} from 'react';
import {useWatch} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {
	IUnifiedFormulaHookProps,
	IGenericFormulaHookReturn
} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {getComparisonOrderSchema} from '@settings/_lib/utils/hiring-programs/hiring-program.schema';
import {SALARY_SCALE_UNITS_KEY} from '@settings/_lib/constants/hiring-program.constants';
import {useFieldArrayFieldConditionalUnregister} from '@bloovo/web-core/hooks';

/**
 * Hook for managing comparison_order (Allowed Grade Difference) input visibility
 *
 * @description Handles the comparison_order input in the matching formula
 *
 * ## Visibility Rules
 *
 * | jobpost_dropdown Value | Show Input? |
 * |------------------------|-------------|
 * | 'salary_scale_units'   | Yes         |
 * | Any other value        | No          |
 * | Empty/undefined        | No          |
 *
 * Note: This is separate from job_level_mismatch_comparison_order which requires
 * is_job_level_related to be checked.
 *
 * @param namePrefix - Name prefix for the formula item
 * @param formulaFieldIndex - Index of the formula item in the matching_formula array
 * @returns showComparisonOrder - Whether to render the input
 * @returns comparisonOrderSchema - Schema for the number input
 */
export const useHiringProgramFormulaComparisonOrder = ({
	namePrefix
}: IUnifiedFormulaHookProps): IGenericFormulaHookReturn => {
	const t = useTranslations('hiring_program');
	// Watch jobpost_dropdown value
	const [jobpostDropdownValue] = useWatch({
		name: [`${namePrefix}.jobpost_dropdown`]
	});

	// Derive: visibility based on jobpost_dropdown value (no checkbox dependency)
	const showComparisonOrder = jobpostDropdownValue === SALARY_SCALE_UNITS_KEY;

	// Build: input schema
	// Note: isRequired is now handled internally via conditionalValidation with dependsOn
	const comparisonOrderSchema = useMemo(
		() =>
			getComparisonOrderSchema({
				t,
				namePrefix
			}),
		[namePrefix]
	);

	// Unregister field when visibility changes from true to false
	// This prevents race condition during field array item deletion
	useFieldArrayFieldConditionalUnregister({
		fieldName: `${namePrefix}.comparison_order`,
		show: showComparisonOrder
	});

	return {
		show: showComparisonOrder,
		schema: comparisonOrderSchema
	};
};
