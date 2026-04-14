import {useMemo} from 'react';
import {useWatch} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {
	IUnifiedFormulaHookProps,
	IGenericFormulaHookReturn
} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {getJobPostDropdownSchema} from '@settings/_lib/utils/hiring-programs/hiring-program.schema';
import {findInputSchemaById, isCompositeType} from '@settings/_lib/utils/hiring-programs/hiring-program.utils';
import {useFieldArrayFieldConditionalUnregister} from '@bloovo/web-core/hooks';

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
 * @param jobseekerFields - List of available jobseeker fields
 * @returns showCompareJobPostDropdown - Whether to render the dropdown
 * @returns compareJobPostDropdownSchema - Schema for the dropdown input
 */
export const useHiringProgramFormulaCompareJobPostDropdown = ({
	namePrefix,
	jobseekerFields
}: IUnifiedFormulaHookProps): IGenericFormulaHookReturn => {
	const t = useTranslations('hiring_program');

	// Watch field, sub_field, and compare_from_job_post values
	const [fieldValue, subFieldValue, compareFromJobPost] = useWatch({
		name: [`${namePrefix}.field`, `${namePrefix}.sub_field`, `${namePrefix}.compare_from_job_post`]
	});

	// Derive: visibility based on compare_from_job_post and valid field selection
	const showCompareJobPostDropdown = useMemo(() => {
		// Must have compare_from_job_post enabled
		if (!compareFromJobPost) return false;

		const selectedField = findInputSchemaById(jobseekerFields, fieldValue);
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
	// Note: isRequired is now handled internally via conditionalValidation with dependsOn
	const compareJobPostDropdownSchema = getJobPostDropdownSchema({
		t,
		namePrefix
	});

	// Unregister field when visibility changes from true to false
	// This prevents race condition during field array item deletion
	useFieldArrayFieldConditionalUnregister({
		fieldName: `${namePrefix}.jobpost_dropdown`,
		show: showCompareJobPostDropdown
	});

	return {
		show: showCompareJobPostDropdown,
		schema: compareJobPostDropdownSchema
	};
};
