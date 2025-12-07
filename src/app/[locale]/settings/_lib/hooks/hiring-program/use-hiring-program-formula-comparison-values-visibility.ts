import {useMemo} from 'react';
import {useFormContext, useWatch} from 'react-hook-form';
import {
	IHiringProgramFormData,
	IUseHiringProgramFormulaComparisonValuesVisibilityProps,
	IUseHiringProgramFormulaComparisonValuesVisibilityReturn
} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {isHasValueRelation} from '@settings/_lib/utils/hiring-programs/hiring-program.utils';

/**
 * Hook for determining comparison values input visibility
 *
 * @description Determines whether the comparison values input should be shown
 * based on the effective field, relation, and compare_from_job_post state.
 *
 * ## Scenarios
 *
 * | Effective Field | Relation | Compare From Job Post | Show? |
 * |-----------------|----------|----------------------|-------|
 * | null | Any | Any | No |
 * | Valid | $hasValue | Any | No |
 * | Valid | Other | true | No |
 * | Valid | Other | false | Yes |
 *
 * @example
 * // Scenario: No field selected
 * effectiveField = null → showComparisonValues = false
 *
 * @example
 * // Scenario: Field selected with $hasValue relation
 * effectiveField = Skills, relation = "$hasValue" → showComparisonValues = false
 *
 * @example
 * // Scenario: Field selected, comparing from job post
 * effectiveField = Skills, relation = "$eq", compare_from_job_post = true → showComparisonValues = false
 *
 * @example
 * // Scenario: Field selected, manual comparison
 * effectiveField = Skills, relation = "$eq", compare_from_job_post = false → showComparisonValues = true
 *
 * @param formulaFieldIndex - Index of the formula item in the matching_formula array
 * @param effectiveField - The resolved effective field from useHiringProgramFormulaComparisonValuesEffectiveField
 * @returns showComparisonValues - Whether to render the comparison values input
 */
export const useHiringProgramFormulaComparisonValuesVisibility = ({
	namePrefix,
	effectiveField
}: IUseHiringProgramFormulaComparisonValuesVisibilityProps): IUseHiringProgramFormulaComparisonValuesVisibilityReturn => {
	const {control} = useFormContext<IHiringProgramFormData>();

	// Watch: relation selection
	const relationValue = useWatch({
		control,
		name: `${namePrefix}.relation`
	});

	// Watch: compare from job post switch
	const compareFromJobPost = useWatch({
		control,
		name: `${namePrefix}.compare_from_job_post`
	});

	// Derive: visibility based on all conditions
	const showComparisonValues = useMemo(() => {
		// Scenario 1: No effective field selected → Hidden
		if (!effectiveField) return false;

		// Scenario 2: Relation is $hasValue → Hidden (only checking existence, no comparison needed)
		if (isHasValueRelation(relationValue)) return false;

		// Scenario 3: Comparing from job post → Hidden (values come from job post, not manual entry)
		if (compareFromJobPost) return false;

		// Scenario 4: All conditions pass → Visible
		return true;
	}, [effectiveField, relationValue, compareFromJobPost]);

	return {
		showComparisonValues
	};
};
