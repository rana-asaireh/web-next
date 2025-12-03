import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {OFFER_API_LINKS} from '@settings/_lib/constants/api';
import {ISalaryScaleData, ISalaryScaleItem} from '@settings/_lib/models/offer-settings/salary-scale.interface';
import {Control, useWatch} from 'react-hook-form';

/**
 * Fetches salary scale levels and exposes a helper that determines
 * whether a specific level input should be disabled.
 *
 * A level becomes disabled when its previous level has no value.
 * This ensures sequential salary scale entry (e.g., you cannot fill level 3
 * before level 2 is filled).
 */
export const useSalaryScaleLevels = ({
	control
}: {
	control: Control<ISalaryScaleData>;
}): {
	salaryScaleData?: ISalaryScaleItem[];
	isScaleLevelFieldDisabled: (params: {index: number}) => boolean;
} => {
	// Fetch salary scale levels data
	const {data: salaryScaleData} = useKbFetch<ISalaryScaleItem[]>({
		url: OFFER_API_LINKS.OFFER_LETTERS_SALARY_SCALE_LEVELS
	});
	const fieldNames = salaryScaleData?.map((salaryScaleLevel) => salaryScaleLevel.name) ?? [];

	// Watch values of all scale level fields dynamically
	const watchedValues = useWatch({
		control,
		name: fieldNames
	}) as (string | undefined)[] | undefined;

	// const levels = Array.isArray(watchedValues) ? watchedValues : [];

	// Helper: get previous level’s value
	// const getPreviousLevelValue = (index: number) => (index === 0 ? undefined : levels[index - 1]);

	// Disable field when previous level is empty or undefined
	// const isScaleLevelFieldDisabled = ({index}: {index: number}) => {
	// 	if (index === 0) return false;
	// 	const prev = getPreviousLevelValue(index);
	//
	// 	return prev === undefined || prev === '';
	// };

	return {
		salaryScaleData,
		isScaleLevelFieldDisabled: ({index}: {index: number}) =>
			index > 0 && (!watchedValues?.[index - 1] || watchedValues[index - 1] === '')
	};
};
