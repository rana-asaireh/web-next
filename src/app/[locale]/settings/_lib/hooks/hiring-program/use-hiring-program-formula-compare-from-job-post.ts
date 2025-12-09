import {useFormContext, useWatch} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {
	IHiringProgramFormData,
	IUseHiringProgramFormulaCompareFromJobPostReturn
} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {getCompareFromJobPostSchema} from '@settings/_lib/utils/hiring-programs/hiring-program.schema';
import {isHasValueRelation} from '@settings/_lib/utils/hiring-programs/hiring-program.utils';
import {MatchingFormulaItemPath} from '@settings/_lib/models/hiring-program/hiring-program.type';

/**
 * Hook for managing compare from job post switch visibility
 *
 * @description Handles the compare_from_job_post switch in the matching formula
 *
 * ## Scenarios
 *
 * | Scenario | Visibility |
 * |----------|------------|
 * | relation === $hasValue | Hidden |
 * | relation !== $hasValue | Visible |
 *
 * @param namePrefix - Name prefix for the formula item
 * @returns showCompareFromJobPost - Whether to render the switch
 * @returns compareFromJobPostSchema - Schema for the switch input
 */
export const useHiringProgramFormulaCompareFromJobPost = ({
	namePrefix
}: {
	namePrefix: MatchingFormulaItemPath;
}): IUseHiringProgramFormulaCompareFromJobPostReturn => {
	const t = useTranslations('hiring_program');
	const {control} = useFormContext<IHiringProgramFormData>();

	// Watch: relation selection
	const relationValue = useWatch({
		control,
		name: `${namePrefix}.relation`
	});

	// Scenario: Hidden when relation === '$hasValue'
	const showCompareFromJobPost = !isHasValueRelation(relationValue);

	// Build switch schema
	const compareFromJobPostSchema = getCompareFromJobPostSchema({t, namePrefix});

	return {
		showCompareFromJobPost,
		compareFromJobPostSchema
	};
};
