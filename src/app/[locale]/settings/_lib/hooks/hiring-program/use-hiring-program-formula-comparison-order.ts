import {useEffect, useMemo} from 'react';
import {useFormContext} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {
	IHiringProgramFormData,
	IUseHiringProgramFormulaComparisonOrderProps,
	IUseHiringProgramFormulaComparisonOrderReturn
} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {getComparisonOrderSchema} from '@settings/_lib/utils/hiring-programs/hiring-program.schema';
import {SALARY_SCALE_UNITS_KEY} from '@settings/_lib/constants/hiring-program.constants';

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
 * @param jobpostDropdownValue - Watched jobpost_dropdown value from parent
 * @returns showComparisonOrder - Whether to render the input
 * @returns comparisonOrderSchema - Schema for the number input
 */
export const useHiringProgramFormulaComparisonOrder = ({
	namePrefix,
	formulaFieldIndex,
	jobpostDropdownValue
}: IUseHiringProgramFormulaComparisonOrderProps & {
	jobpostDropdownValue?: string;
}): IUseHiringProgramFormulaComparisonOrderReturn => {
	const t = useTranslations('hiring_program');
	const {formState, unregister} = useFormContext<IHiringProgramFormData>();

	// Derive: visibility based on jobpost_dropdown value (no checkbox dependency)
	const showComparisonOrder = jobpostDropdownValue === SALARY_SCALE_UNITS_KEY;

	// Reset: unregister field when hidden
	useEffect(() => {
		const dirtyFields = formState.dirtyFields?.matching_formula?.[formulaFieldIndex];
		if (!dirtyFields?.jobpost_dropdown || showComparisonOrder) return;
		unregister(`${namePrefix}.comparison_order`);
	}, [showComparisonOrder, namePrefix]);

	// Build: input schema
	const comparisonOrderSchema = useMemo(
		() =>
			getComparisonOrderSchema({
				t,
				namePrefix
			}),
		[namePrefix]
	);

	return {
		showComparisonOrder,
		comparisonOrderSchema
	};
};
