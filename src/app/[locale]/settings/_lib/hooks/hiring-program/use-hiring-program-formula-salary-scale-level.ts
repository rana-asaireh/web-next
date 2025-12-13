import {useMemo} from 'react';
import {useWatch} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {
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
 * @returns showSalaryScaleLevel - Whether to render the dropdown
 * @returns salaryScaleLevelSchema - Schema for the dropdown input
 */
export const useHiringProgramFormulaSalaryScaleLevel = ({
	namePrefix,
	formulaFieldIndex
}: IUseHiringProgramFormulaSalaryScaleLevelProps): IUseHiringProgramFormulaSalaryScaleLevelReturn => {
	const t = useTranslations('hiring_program');
	// Watch jobpost_dropdown value
	const [jobpostDropdownValue] = useWatch({
		name: [`${namePrefix}.jobpost_dropdown`]
	});

	// Derive: visibility based on jobpost_dropdown value
	const showSalaryScaleLevel = jobpostDropdownValue === SALARY_SCALE_UNITS_KEY;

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
