import {useEffect, useMemo} from 'react';
import {useFormContext, useWatch} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {
	IHiringProgramFormData,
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
 * @param formulaFieldIndex - Index of the formula item in the matching_formula array
 * @returns showJobLevelMismatch - Whether to render the input
 * @returns jobLevelMismatchSchema - Schema for the number input
 */
export const useHiringProgramFormulaJobLevelMismatch = ({
	namePrefix,
	formulaFieldIndex
}: IUseHiringProgramFormulaJobLevelMismatchProps): IUseHiringProgramFormulaJobLevelMismatchReturn => {
	const t = useTranslations('hiring_program');
	const {control, formState, unregister} = useFormContext<IHiringProgramFormData>();

	// Watch: jobpost_dropdown selection
	const jobpostDropdownValue = useWatch({
		control,
		name: `${namePrefix}.jobpost_dropdown`
	});

	// Watch: is_job_level_related checkbox
	const isJobLevelRelatedValue = useWatch({
		control,
		name: `${namePrefix}.is_job_level_related`
	});

	// Derive: visibility based on both conditions
	const showJobLevelMismatch = jobpostDropdownValue === SALARY_SCALE_UNITS_KEY && isJobLevelRelatedValue === true;

	// Reset: unregister field when hidden
	useEffect(() => {
		const dirtyFields = formState.dirtyFields?.matching_formula?.[formulaFieldIndex];
		if ((!dirtyFields?.jobpost_dropdown && !dirtyFields?.is_job_level_related) || showJobLevelMismatch) return;
		unregister(`${namePrefix}.job_level_mismatch_comparison_order`);
	}, [showJobLevelMismatch, namePrefix]);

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
