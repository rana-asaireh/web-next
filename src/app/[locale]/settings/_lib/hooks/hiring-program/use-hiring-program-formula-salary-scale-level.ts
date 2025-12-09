import {useEffect, useMemo} from 'react';
import {useFormContext} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {
	IHiringProgramFormData,
	IUseHiringProgramFormulaSalaryScaleLevelProps,
	IUseHiringProgramFormulaSalaryScaleLevelReturn
} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {getSalaryScaleLevelDropdownSchema} from '@settings/_lib/utils/hiring-programs/hiring-program.schema';
import {SALARY_SCALE_UNITS_KEY} from '@settings/_lib/constants/hiring-program.constants';

/**
 * Hook for managing salary scale level dropdown visibility
 *
 * @description Handles the salary_scale_level dropdown in the matching formula
 *
 * ## Scenarios
 *
 * | jobpost_dropdown Value | Show Dropdown? |
 * |------------------------|----------------|
 * | 'salary_scale_units' | Yes |
 * | Any other value | No |
 * | Empty/undefined | No |
 *
 * @param namePrefix - Name prefix for the formula item
 * @param formulaFieldIndex - Index of the formula item in the matching_formula array
 * @param jobpostDropdownValue - Watched jobpost_dropdown value from parent
 * @returns showSalaryScaleLevel - Whether to render the dropdown
 * @returns salaryScaleLevelSchema - Schema for the dropdown input
 */
export const useHiringProgramFormulaSalaryScaleLevel = ({
	namePrefix,
	formulaFieldIndex,
	jobpostDropdownValue
}: IUseHiringProgramFormulaSalaryScaleLevelProps & {
	jobpostDropdownValue?: string;
}): IUseHiringProgramFormulaSalaryScaleLevelReturn => {
	const t = useTranslations('hiring_program');
	const {formState, unregister} = useFormContext<IHiringProgramFormData>();

	// Derive: visibility based on jobpost_dropdown value
	const showSalaryScaleLevel = jobpostDropdownValue === SALARY_SCALE_UNITS_KEY;

	useEffect(() => {
		const dirtyFields = formState.dirtyFields?.matching_formula?.[formulaFieldIndex];
		if (!dirtyFields?.jobpost_dropdown || showSalaryScaleLevel) return;
		unregister(`${namePrefix}.salary_scale_level`);
	}, [showSalaryScaleLevel, namePrefix]);

	// Build: dropdown schema
	const salaryScaleLevelSchema = useMemo(
		() =>
			getSalaryScaleLevelDropdownSchema({
				t,
				namePrefix
			}),
		[namePrefix]
	);

	return {
		showSalaryScaleLevel,
		salaryScaleLevelSchema
	};
};
