import {useFormContext, useWatch} from 'react-hook-form';
import {IHiringProgramFormData} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {MatchingFormulaItemPath} from '@settings/_lib/models/hiring-program/hiring-program.type';

/**
 * Hook for watching form values needed by JobPostConfigurationInputs group
 *
 * @description Consolidates useWatch calls for:
 * - CompareJobPostDropdown (needs: field, sub_field, compare_from_job_post)
 * - SalaryScaleLevel (needs: jobpost_dropdown)
 * - ComparisonOrder (needs: jobpost_dropdown)
 * - JobLevelMismatch (needs: jobpost_dropdown, is_job_level_related)
 *
 * @param namePrefix - Name prefix for the formula item
 * @returns Watched values for JobPostConfigurationInputs children
 */
export const useJobPostConfigurationInputsWatchValues = ({
	namePrefix
}: {
	namePrefix: MatchingFormulaItemPath;
}): {
	fieldValue: string;
	subFieldValue?: string;
	compareFromJobPost: boolean;
	jobpostDropdownValue: string;
	isJobLevelRelatedValue: boolean;
} => {
	const {control} = useFormContext<IHiringProgramFormData>();

	const [fieldValue, subFieldValue, compareFromJobPost, jobpostDropdownValue, isJobLevelRelatedValue] = useWatch({
		control,
		name: [
			`${namePrefix}.field`,
			`${namePrefix}.sub_field`,
			`${namePrefix}.compare_from_job_post`,
			`${namePrefix}.jobpost_dropdown`,
			`${namePrefix}.is_job_level_related`
		]
	});

	return {
		fieldValue,
		subFieldValue,
		compareFromJobPost,
		jobpostDropdownValue,
		isJobLevelRelatedValue
	};
};
