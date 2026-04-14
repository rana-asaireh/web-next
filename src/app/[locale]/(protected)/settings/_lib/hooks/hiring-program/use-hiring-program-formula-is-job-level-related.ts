import {useMemo} from 'react';
import {useWatch} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {
	IUnifiedFormulaHookProps,
	IGenericFormulaHookReturn
} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {getIsJobLevelRelatedSchema} from '@settings/_lib/utils/hiring-programs/hiring-program.schema';
import {SALARY_SCALE_UNITS_KEY} from '@settings/_lib/constants/hiring-program.constants';
import {useFieldArrayFieldConditionalUnregister} from '@bloovo/web-core/hooks';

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
 * @returns showIsJobLevelRelated - Whether to render the switch
 * @returns isJobLevelRelatedSchema - Schema for the switch input
 */
export const useHiringProgramFormulaIsJobLevelRelated = ({
	namePrefix
}: IUnifiedFormulaHookProps): IGenericFormulaHookReturn => {
	const t = useTranslations('hiring_program');
	// Watch jobpost_dropdown value
	const [jobpostDropdownValue] = useWatch({
		name: [`${namePrefix}.jobpost_dropdown`]
	});

	// Derive: visibility based on jobpost_dropdown value
	const showIsJobLevelRelated = jobpostDropdownValue === SALARY_SCALE_UNITS_KEY;

	// Build: switch schema
	const isJobLevelRelatedSchema = useMemo(
		() =>
			getIsJobLevelRelatedSchema({
				t,
				namePrefix
			}),
		[namePrefix]
	);

	// Unregister field when visibility changes from true to false
	// This prevents race condition during field array item deletion
	useFieldArrayFieldConditionalUnregister({
		fieldName: `${namePrefix}.is_job_level_related`,
		show: showIsJobLevelRelated
	});

	return {
		show: showIsJobLevelRelated,
		schema: isJobLevelRelatedSchema
	};
};
