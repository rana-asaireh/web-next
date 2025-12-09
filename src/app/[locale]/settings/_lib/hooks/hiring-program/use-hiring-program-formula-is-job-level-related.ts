import {useEffect, useMemo} from 'react';
import {useFormContext} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {
	IHiringProgramFormData,
	IUseHiringProgramFormulaIsJobLevelRelatedProps,
	IUseHiringProgramFormulaIsJobLevelRelatedReturn
} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {getIsJobLevelRelatedSchema} from '@settings/_lib/utils/hiring-programs/hiring-program.schema';
import {SALARY_SCALE_UNITS_KEY} from '@settings/_lib/constants/hiring-program.constants';

/**
 * Hook for managing is_job_level_related switch visibility
 *
 * @description Handles the is_job_level_related checkbox in the matching formula
 *
 * ## Visibility Rules
 *
 * | jobpost_dropdown Value | Show Checkbox? |
 * |------------------------|----------------|
 * | 'salary_scale_units'   | Yes            |
 * | Any other value        | No             |
 * | Empty/undefined        | No             |
 *
 * ## Reset Rules
 * When hidden, unregisters:
 * - is_job_level_related
 * - job_level_mismatch_comparison_order
 *
 * @param namePrefix - Name prefix for the formula item
 * @param formulaFieldIndex - Index of the formula item in the matching_formula array
 * @param jobpostDropdownValue - Watched jobpost_dropdown value from parent
 * @returns showIsJobLevelRelated - Whether to render the switch
 * @returns isJobLevelRelatedSchema - Schema for the switch input
 */
export const useHiringProgramFormulaIsJobLevelRelated = ({
	namePrefix,
	formulaFieldIndex,
	jobpostDropdownValue
}: IUseHiringProgramFormulaIsJobLevelRelatedProps & {
	jobpostDropdownValue?: string;
}): IUseHiringProgramFormulaIsJobLevelRelatedReturn => {
	const t = useTranslations('hiring_program');
	const {formState, unregister} = useFormContext<IHiringProgramFormData>();

	// Derive: visibility based on jobpost_dropdown value
	const showIsJobLevelRelated = jobpostDropdownValue === SALARY_SCALE_UNITS_KEY;

	// Reset: unregister fields when hidden
	useEffect(() => {
		const dirtyFields = formState.dirtyFields?.matching_formula?.[formulaFieldIndex];
		if (!dirtyFields?.jobpost_dropdown || showIsJobLevelRelated) return;
		unregister(`${namePrefix}.is_job_level_related`);
		unregister(`${namePrefix}.job_level_mismatch_comparison_order`);
	}, [showIsJobLevelRelated, namePrefix]);

	// Build: switch schema
	const isJobLevelRelatedSchema = useMemo(
		() =>
			getIsJobLevelRelatedSchema({
				t,
				namePrefix
			}),
		[namePrefix]
	);

	return {
		showIsJobLevelRelated,
		isJobLevelRelatedSchema
	};
};
