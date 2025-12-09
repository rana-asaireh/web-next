import {useEffect, useMemo} from 'react';
import {useFormContext} from 'react-hook-form';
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
 * @param namePrefix - Name prefix for the formula item
 * @param formulaFieldIndex - Index of the formula item in the matching_formula array
 * @param jobseekerFields - List of available jobseeker fields
 * @param fieldValue - Watched field value from parent
 * @param subFieldValue - Watched sub-field value from parent
 * @param compareFromJobPost - Watched compare_from_job_post value from parent
 * @returns showCompareJobPostDropdown - Whether to render the dropdown
 * @returns compareJobPostDropdownSchema - Schema for the dropdown input
 */
export const useHiringProgramFormulaCompareJobPostDropdown = ({
	namePrefix,
	formulaFieldIndex,
	jobseekerFields,
	fieldValue,
	subFieldValue,
	compareFromJobPost
}: IUseHiringProgramFormulaCompareJobPostDropdownProps & {
	fieldValue?: string;
	subFieldValue?: string;
	compareFromJobPost?: boolean;
}): IUseHiringProgramFormulaCompareJobPostDropdownReturn => {
	const t = useTranslations('hiring_program');
	const {formState, unregister} = useFormContext<IHiringProgramFormData>();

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
