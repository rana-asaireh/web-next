import {useWatch} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {
	IUnifiedFormulaHookProps,
	IGenericFormulaHookReturn
} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {getCompareFromJobPostSchema} from '@settings/_lib/utils/hiring-programs/hiring-program.schema';
import {isHasValueRelation} from '@settings/_lib/utils/hiring-programs/hiring-program.utils';
import {useFieldArrayFieldConditionalUnregister} from '@bloovo/web-core/hooks';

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
}: IUnifiedFormulaHookProps): IGenericFormulaHookReturn => {
	const t = useTranslations('hiring_program');
	const [relationValue] = useWatch({
		name: [`${namePrefix}.relation`]
	});

	// Scenario: Hidden when relation === '$hasValue'
	const showCompareFromJobPost = !isHasValueRelation(relationValue);
	// Build switch schema
	const compareFromJobPostSchema = getCompareFromJobPostSchema({t, namePrefix});

	// Unregister field when visibility changes from true to false
	// This prevents race condition during field array item deletion
	useFieldArrayFieldConditionalUnregister({
		fieldName: `${namePrefix}.compare_from_job_post`,
		show: showCompareFromJobPost
	});

	return {
		show: showCompareFromJobPost,
		schema: compareFromJobPostSchema
	};
};
