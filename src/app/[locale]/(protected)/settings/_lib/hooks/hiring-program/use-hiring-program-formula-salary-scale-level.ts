import {useMemo} from 'react';
import {useWatch} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {
	IUnifiedFormulaHookProps,
	IGenericFormulaHookReturn
} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {getSalaryScaleLevelDropdownSchema} from '@settings/_lib/utils/hiring-programs/hiring-program.schema';
import {SALARY_SCALE_UNITS_KEY} from '@settings/_lib/constants/hiring-program.constants';
import {useFieldArrayFieldConditionalUnregister} from '@bloovo/web-core/hooks';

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
 * @returns showSalaryScaleLevel - Whether to render the dropdown
 * @returns salaryScaleLevelSchema - Schema for the dropdown input
 */
export const useHiringProgramFormulaSalaryScaleLevel = ({
	namePrefix
}: IUnifiedFormulaHookProps): IGenericFormulaHookReturn => {
	const t = useTranslations('hiring_program');
	// Watch jobpost_dropdown value
	const [jobpostDropdownValue] = useWatch({
		name: [`${namePrefix}.jobpost_dropdown`]
	});

	// Derive: visibility based on jobpost_dropdown value
	const showSalaryScaleLevel = jobpostDropdownValue === SALARY_SCALE_UNITS_KEY;

	// Build: dropdown schema
	// Note: isRequired is now handled internally via conditionalValidation with dependsOn
	const salaryScaleLevelSchema = useMemo(
		() =>
			getSalaryScaleLevelDropdownSchema({
				t,
				namePrefix
			}),
		[namePrefix]
	);

	// Unregister field when visibility changes from true to false
	// This prevents race condition during field array item deletion
	useFieldArrayFieldConditionalUnregister({
		fieldName: `${namePrefix}.salary_scale_level`,
		show: showSalaryScaleLevel
	});

	return {
		show: showSalaryScaleLevel,
		schema: salaryScaleLevelSchema
	};
};
