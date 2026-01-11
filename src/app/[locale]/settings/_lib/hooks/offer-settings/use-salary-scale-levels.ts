import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {OFFER_API_LINKS} from '@settings/_lib/constants/api';
import {ISalaryScaleItem} from '@settings/_lib/models/offer-settings/salary-scale.interface';
import {useEffect} from 'react';
import {useFormContext, useWatch} from 'react-hook-form';

/**
 * Fetches salary scale levels and exposes a helper that determines
 * whether a specific level input should be disabled.
 *
 * A level becomes disabled when its previous level has no value.
 * This ensures sequential salary scale entry (e.g., you cannot fill level 3
 * before level 2 is filled).
 */
export const useSalaryScaleLevels = (): {
	salaryScaleData?: ISalaryScaleItem[];
	isScaleLevelFieldDisabled: (params: {index: number}) => boolean;
	watchedValues: string[];
} => {
	const {control, setValue, watch} = useFormContext();
	// Fetch salary scale levels data
	const {data: salaryScaleData} = useKbFetch<ISalaryScaleItem[]>({
		url: OFFER_API_LINKS.OFFER_LETTERS_SALARY_SCALE_LEVELS
	});
	const fieldNames = salaryScaleData?.map((salaryScaleLevel) => salaryScaleLevel.name) ?? [];

	// Watch values of all scale level fields dynamically
	const watchedValues = useWatch({
		control,
		name: fieldNames
	});
	useEffect(() => {
		const subscription = watch((value, {name}: {name?: string}) => {
			if (!name) return;

			const index = fieldNames.indexOf(name);
			if (index !== -1) {
				// If field at 'index' changed, reset all subsequent fields
				for (let i = index + 1; i < fieldNames.length; i++) {
					setValue(fieldNames[i], '');
				}
			}
		});

		return () => subscription.unsubscribe();
	}, [fieldNames]);

	return {
		salaryScaleData,
		isScaleLevelFieldDisabled: ({index}: {index: number}) =>
			index > 0 && (!watchedValues?.[index - 1] || watchedValues[index - 1] === ''),
		watchedValues
	};
};
