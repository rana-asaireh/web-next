import {useFormContext, useWatch} from 'react-hook-form';
import {useDidUpdate} from '@mantine/hooks';
import {
	IHiringProgramFormData,
	IUseHiringProgramFormulaResetProps,
	IUseHiringProgramFormulaResetReturn
} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {isHasValueRelation} from '@settings/_lib/utils/hiring-programs/hiring-program.utils';
import {SALARY_SCALE_UNITS_KEY} from '@settings/_lib/constants/hiring-program.constants';

/**
 * Hook for managing field reset cascades in hiring program formula items
 *
 * @description Handles all field dependency resets when parent fields change.
 * This hook centralizes all reset logic to ensure consistent behavior across the form.
 *
 * ## Reset Scenarios
 *
 * | When | Reset Fields |
 * |------|--------------|
 * | `field` changes | `sub_field`, `relation` (if !== '$hasValue'), `value`, `comparison_order` |
 * | `sub_field` changes | `relation` (if !== '$hasValue'), `value` |
 * | `relation === '$hasValue'` | `compare_from_job_post`, `value` |
 * | `compare_from_job_post` = true | `value` |
 * | `compare_from_job_post` = false | `jobpost_dropdown`, `salary_scale_level`, `comparison_order`, `is_job_level_related`, `job_level_mismatch_comparison_order` |
 * | `jobpost_dropdown` !== 'salary_scale_units' | `salary_scale_level`, `comparison_order`, `is_job_level_related`, `job_level_mismatch_comparison_order` |
 * | `is_job_level_related` = false | `job_level_mismatch_comparison_order` |
 *
 * @param namePrefix - Name prefix for the formula item (e.g., 'matching_formula.0')
 * @param formulaFieldIndex - Index of the formula item in the matching_formula array
 * @param jobseekerFields - List of available jobseeker fields
 * @returns void - This is a side-effect hook
 */
export const useHiringProgramFormulaReset = ({
	namePrefix,
	formulaFieldIndex,
	jobseekerFields
}: IUseHiringProgramFormulaResetProps): IUseHiringProgramFormulaResetReturn => {
	const {getValues, setValue} = useFormContext<IHiringProgramFormData>();

	// Watch all relevant fields for changes
	const [fieldValue, subFieldValue, relationValue, compareFromJobPostValue, jobpostDropdownValue, isJobLevelRelatedValue] =
		useWatch({
			name: [
				`${namePrefix}.field`,
				`${namePrefix}.sub_field`,
				`${namePrefix}.relation`,
				`${namePrefix}.compare_from_job_post`,
				`${namePrefix}.jobpost_dropdown`,
				`${namePrefix}.is_job_level_related`
			]
		});

	// Reset Scenario 1: Field Change Reset
	// When main field changes, reset: sub_field, relation (conditionally), value, comparison_order
	useDidUpdate(() => {
		// Reset sub_field to empty string
		setValue(`${namePrefix}.sub_field`, '');

		// Reset relation only if it's not '$hasValue'
		const currentRelation = getValues(`${namePrefix}.relation`);
		if (!isHasValueRelation(currentRelation)) {
			setValue(`${namePrefix}.relation`, '');
		}

		// Always reset comparison values to empty array
		setValue(`${namePrefix}.value`, []);

		// Always reset comparison order to empty string
		setValue(`${namePrefix}.comparison_order`, '');
	}, [fieldValue, namePrefix]);

	// Reset Scenario 2: Sub-field Change Reset
	// When sub_field changes, reset: relation (conditionally), value
	useDidUpdate(() => {
		// Only reset if sub_field actually changed (not on initial mount)
		if (!!subFieldValue) {
			// Reset relation only if it's not '$hasValue'
			const currentRelation = getValues(`${namePrefix}.relation`);
			if (!isHasValueRelation(currentRelation)) {
				setValue(`${namePrefix}.relation`, '');
			}

			// Always reset comparison values
			setValue(`${namePrefix}.value`, []);
		}
	}, [subFieldValue, namePrefix]);

	// Reset Scenario 3: Relation = HAS_VALUE Reset
	// When relation is '$hasValue', reset: compare_from_job_post, value
	useDidUpdate(() => {
		if (isHasValueRelation(relationValue)) {
			// Reset compare_from_job_post to false
			setValue(`${namePrefix}.compare_from_job_post`, false);

			// Reset comparison values to empty array
			setValue(`${namePrefix}.value`, []);
		}
	}, [relationValue, namePrefix]);

	// Reset Scenario 4: Compare from Job Post Toggle
	// When compare_from_job_post changes, reset dependent fields
	useDidUpdate(() => {
		if (!!compareFromJobPostValue) {
			// If enabled, reset comparison values (they should be hidden)
			setValue(`${namePrefix}.value`, []);
		} else {
			// If disabled, reset all job post related fields
			setValue(`${namePrefix}.jobpost_dropdown`, '');
			setValue(`${namePrefix}.salary_scale_level`, '');
			setValue(`${namePrefix}.comparison_order`, '');
			setValue(`${namePrefix}.is_job_level_related`, false);
			setValue(`${namePrefix}.job_level_mismatch_comparison_order`, undefined);
		}
	}, [compareFromJobPostValue, namePrefix]);

	// Reset Scenario 5: Job Post Dropdown Change
	// When jobpost_dropdown changes and is not 'salary_scale_units', reset salary scale fields
	useDidUpdate(() => {
		if (jobpostDropdownValue && jobpostDropdownValue !== SALARY_SCALE_UNITS_KEY) {
			// Reset all salary scale related fields
			setValue(`${namePrefix}.salary_scale_level`, '');
			setValue(`${namePrefix}.comparison_order`, '');
			setValue(`${namePrefix}.is_job_level_related`, false);
			setValue(`${namePrefix}.job_level_mismatch_comparison_order`, undefined);
		}
	}, [jobpostDropdownValue, namePrefix]);

	// Reset Scenario 6: Is Job Level Related Toggle
	// When is_job_level_related is false, reset job_level_mismatch_comparison_order
	useDidUpdate(() => {
		if (isJobLevelRelatedValue === false) {
			setValue(`${namePrefix}.job_level_mismatch_comparison_order`, undefined);
		}
	}, [isJobLevelRelatedValue, namePrefix]);

	// Return void - this is a side-effect hook
	return {};
};
