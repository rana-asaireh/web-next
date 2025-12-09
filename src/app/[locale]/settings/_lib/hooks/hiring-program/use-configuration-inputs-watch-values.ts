import {useFormContext, useWatch} from 'react-hook-form';
import {IHiringProgramFormData} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {MatchingFormulaItemPath} from '@settings/_lib/models/hiring-program/hiring-program.type';

/**
 * Hook for watching form values needed by ConfigurationInputs group
 *
 * @description Consolidates useWatch calls for:
 * - IsRelative (needs: field, sub_field)
 * - CompareFromJobPost (needs: relation)
 * - IsJobLevelRelated (needs: jobpost_dropdown)
 *
 * @param namePrefix - Name prefix for the formula item
 * @returns Watched values for ConfigurationInputs children
 */
export const useConfigurationInputsWatchValues = ({
	namePrefix
}: {
	namePrefix: MatchingFormulaItemPath;
}): {
	fieldValue: string;
	subFieldValue?: string;
	relationValue: string;
	jobpostDropdownValue: string;
} => {
	const {control} = useFormContext<IHiringProgramFormData>();

	const [fieldValue, subFieldValue, relationValue, jobpostDropdownValue] = useWatch({
		control,
		name: [
			`${namePrefix}.field`,
			`${namePrefix}.sub_field`,
			`${namePrefix}.relation`,
			`${namePrefix}.jobpost_dropdown`
		]
	});

	return {
		fieldValue,
		subFieldValue,
		relationValue,
		jobpostDropdownValue
	};
};
