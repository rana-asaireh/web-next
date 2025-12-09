import {useEffect, useMemo} from 'react';
import {useFormContext, useWatch} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {
	IHiringProgramFormData,
	IUseHiringProgramFormulaCompareJobPostDropdownProps,
	IUseHiringProgramFormulaCompareJobPostDropdownReturn
} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {getJobPostDropdownSchema} from '@settings/_lib/utils/hiring-programs/hiring-program.schema';
import {findFieldById, isCompositeType} from '@settings/_lib/utils/hiring-programs/hiring-program.utils';

/**
 * Hook for managing compare job post dropdown visibility
 *
 * @description Handles the jobpost_dropdown in the matching formula
 *
 * ## Scenarios
 *
 * | Main Field Type | Sub-field Selected? | compare_from_job_post | Show Dropdown? |
 * |-----------------|---------------------|-----------------------|----------------|
 * | Non-composite | N/A | false | No |
 * | Non-composite | N/A | true | Yes |
 * | Composite | No | false | No |
 * | Composite | No | true | No |
 * | Composite | Yes | false | No |
 * | Composite | Yes | true | Yes |
 *
 * **Simplified Rule:** `compare_from_job_post === true AND hasValidFieldSelected`
 *
 * @param formulaFieldIndex - Index of the formula item in the matching_formula array
 * @param jobseekerFields - List of available jobseeker fields
 * @returns showCompareJobPostDropdown - Whether to render the dropdown
 * @returns compareJobPostDropdownSchema - Schema for the dropdown input
 */
export const useHiringProgramFormulaCompareJobPostDropdown = ({
	namePrefix,
	formulaFieldIndex,
	jobseekerFields
}: IUseHiringProgramFormulaCompareJobPostDropdownProps): IUseHiringProgramFormulaCompareJobPostDropdownReturn => {
	const t = useTranslations('hiring_program');
	const {control, formState, unregister} = useFormContext<IHiringProgramFormData>();

	// Watch: main field selection
	const fieldValue = useWatch({
		control,
		name: `${namePrefix}.field`
	});

	// Watch: sub-field selection (for composite fields)
	const subFieldValue = useWatch({
		control,
		name: `${namePrefix}.sub_field`
	});

	// Watch: compare from job post switch
	const compareFromJobPost = useWatch({
		control,
		name: `${namePrefix}.compare_from_job_post`
	});

	// Derive: visibility based on compare_from_job_post and valid field selection
	const showCompareJobPostDropdown = useMemo(() => {
		// Must have compare_from_job_post enabled
		if (!compareFromJobPost) return false;

		const selectedField = findFieldById(jobseekerFields, fieldValue);
		if (!selectedField) return false;

		const isComposite = isCompositeType(selectedField);

		// For composite: requires both field AND sub-field selected
		if (isComposite) {
			return !!subFieldValue;
		}

		// For non-composite: field selection is enough
		return true;
	}, [compareFromJobPost, jobseekerFields, fieldValue, subFieldValue]);

	// Build dropdown schema
	const compareJobPostDropdownSchema = getJobPostDropdownSchema({t, namePrefix});

	useEffect(() => {
		const dirtyFields = formState.dirtyFields?.matching_formula?.[formulaFieldIndex];
		if (!dirtyFields?.compare_from_job_post && !dirtyFields?.field && !dirtyFields?.sub_field) return;
		if (!showCompareJobPostDropdown) {
			unregister(`${namePrefix}.jobpost_dropdown`);
		}
	}, [showCompareJobPostDropdown, namePrefix]);

	return {
		showCompareJobPostDropdown,
		compareJobPostDropdownSchema
	};
};
