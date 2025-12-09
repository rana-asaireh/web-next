import {useFormContext, useWatch} from 'react-hook-form';
import {IHiringProgramFormData} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {MatchingFormulaItemPath} from '@settings/_lib/models/hiring-program/hiring-program.type';

/**
 * Hook for watching form values needed by MatchingFormulaInputs group
 *
 * @description Consolidates useWatch calls for:
 * - SubField (needs: field, relation)
 * - Relation (needs: field, sub_field)
 * - ComparisonValues (needs: field, sub_field, relation, compare_from_job_post)
 *
 * @param namePrefix - Name prefix for the formula item
 * @returns Watched values for MatchingFormulaInputs children
 */
export const useMatchingFormulaInputsWatchValues = ({
	namePrefix
}: {
	namePrefix: MatchingFormulaItemPath;
}): {
	fieldValue: string;
	subFieldValue?: string;
	relationValue: string;
	compareFromJobPost: boolean;
} => {
	const {control} = useFormContext<IHiringProgramFormData>();

	const [fieldValue, subFieldValue, relationValue, compareFromJobPost] = useWatch({
		control,
		name: [
			`${namePrefix}.field`,
			`${namePrefix}.sub_field`,
			`${namePrefix}.relation`,
			`${namePrefix}.compare_from_job_post`
		]
	});

	return {
		fieldValue,
		subFieldValue,
		relationValue,
		compareFromJobPost
	};
};
