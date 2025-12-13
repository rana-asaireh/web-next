import {useMemo} from 'react';
import {useWatch} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {
	IUseHiringProgramFormulaJobLevelMismatchProps,
	IUseHiringProgramFormulaJobLevelMismatchReturn
} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {getJobLevelMismatchOrderSchema} from '@settings/_lib/utils/hiring-programs/hiring-program.schema';
import {SALARY_SCALE_UNITS_KEY} from '@settings/_lib/constants/hiring-program.constants';

/**
 * Hook for managing job_level_mismatch_comparison_order input visibility
 *
 * @description Handles the job_level_mismatch_comparison_order number input in the matching formula
 *
 * ## Visibility Rules
 *
 * | jobpost_dropdown       | is_job_level_related | Show Input? |
 * |------------------------|----------------------|-------------|
 * | 'salary_scale_units'   | true                 | Yes         |
 * | 'salary_scale_units'   | false                | No          |
 * | Any other value        | true/false           | No          |
 * | Empty/undefined        | true/false           | No          |
 *
 * ## Reset Rules
 * When hidden, unregisters:
 * - job_level_mismatch_comparison_order
 *
 * @param namePrefix - Name prefix for the formula item
 * @param formulaFieldIndex - Index of the formula item in the matching_formula array
 * @returns showJobLevelMismatch - Whether to render the input
 * @returns jobLevelMismatchSchema - Schema for the number input
 */
export const useHiringProgramFormulaJobLevelMismatch = ({
	namePrefix,
	formulaFieldIndex
}: IUseHiringProgramFormulaJobLevelMismatchProps): IUseHiringProgramFormulaJobLevelMismatchReturn => {
	const t = useTranslations('hiring_program');
	// const {formState, unregister} = useFormContext<IHiringProgramFormData>();

	// Watch jobpost_dropdown and is_job_level_related values
	const [jobpostDropdownValue, isJobLevelRelatedValue] = useWatch({
		name: [`${namePrefix}.jobpost_dropdown`, `${namePrefix}.is_job_level_related`]
	});

	// Derive: visibility based on both conditions
	const showJobLevelMismatch = jobpostDropdownValue === SALARY_SCALE_UNITS_KEY && isJobLevelRelatedValue === true;

	// Build: number input schema
	const jobLevelMismatchSchema = useMemo(
		() =>
			getJobLevelMismatchOrderSchema({
				t,
				namePrefix
			}),
		[namePrefix]
	);

	return {
		showJobLevelMismatch,
		jobLevelMismatchSchema
	};
};
