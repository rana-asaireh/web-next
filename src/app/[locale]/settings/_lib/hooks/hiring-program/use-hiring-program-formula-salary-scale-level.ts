import {useEffect, useMemo} from 'react';
import {useFormContext, useWatch} from 'react-hook-form';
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
 * @param formulaFieldIndex - Index of the formula item in the matching_formula array
 * @returns showSalaryScaleLevel - Whether to render the dropdown
 * @returns salaryScaleLevelSchema - Schema for the dropdown input
 */
export const useHiringProgramFormulaSalaryScaleLevel = ({
	namePrefix,
	formulaFieldIndex
}: IUseHiringProgramFormulaSalaryScaleLevelProps): IUseHiringProgramFormulaSalaryScaleLevelReturn => {
	const t = useTranslations('hiring_program');
	const {control, formState, unregister} = useFormContext<IHiringProgramFormData>();

	// Watch: jobpost_dropdown selection
	const jobpostDropdownValue = useWatch({
		control,
		name: `${namePrefix}.jobpost_dropdown`
	});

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
