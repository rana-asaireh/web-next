'use client';

import {useState, useCallback} from 'react';
import {useSWRConfig} from 'swr';
import {useTranslations} from 'next-intl';
import {kbFetch, showSuccessToast, revalidateByExactMatchApiKeys} from '@bloovo/web-core/utils';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {SALARY_SCALE_API_LINKS} from '@settings/_lib/constants/api';
import {
	ISalaryScaleLevel,
	ISalaryScaleLevelFormValues,
	ISalaryScaleLevelUpdatePayload,
	IUseSalaryScaleStructureReturn
} from '@settings/_lib/models/offer-settings/salary-scale.interface';

/**
 * Custom hook for managing salary scale structure levels.
 * Handles fetching, updating salary scale levels with proper caching and notifications.
 *
 * @returns {IUseSalaryScaleStructureReturn} Object containing salary scale levels data and operations.
 */
export const useSalaryScaleStructure = (): IUseSalaryScaleStructureReturn => {
	const t = useTranslations('settings');
	const {mutate} = useSWRConfig();
	const [isUpdating, setIsUpdating] = useState(false);

	const {
		data: salaryScaleLevels,
		isLoading,
		error
	} = useKbFetch<ISalaryScaleLevel[]>({
		url: SALARY_SCALE_API_LINKS.GET_SALARY_SCALE_LEVELS
	});

	/**
	 * Updates salary scale levels with the provided form data.
	 * Maps form values to API payload format and handles success/error states.
	 *
	 * @param {ISalaryScaleLevelFormValues} data - Form values containing levels array.
	 */
	const updateSalaryScaleLevels = useCallback(
		async (data: ISalaryScaleLevelFormValues): Promise<void> => {
			setIsUpdating(true);

			try {
				// Map form data to API payload format
				const payload: ISalaryScaleLevelUpdatePayload = {
					levels: data.levels.map((level, index) => ({
						name: level.name,
						order: index + 1,
						id: salaryScaleLevels?.find((existingLevel) => existingLevel.order === index + 1)?._id
					})),
					main: false
				};
				await kbFetch(SALARY_SCALE_API_LINKS.UPDATE_SALARY_SCALE_LEVELS, {
					method: 'PUT',
					payload
				});

				// Revalidate cache to refresh the data
				await revalidateByExactMatchApiKeys({
					keysToRevalidate: [SALARY_SCALE_API_LINKS.GET_SALARY_SCALE_LEVELS],
					revalidate: true,
					mutate
				});

				showSuccessToast({
					message: t('offer_settings.salary_scale_updated_successfully'),
					t
				});
			} finally {
				setIsUpdating(false);
			}
		},
		[salaryScaleLevels, mutate, t]
	);

	return {
		salaryScaleLevels: salaryScaleLevels || [],
		isLoading,
		isUpdating,
		error,
		updateSalaryScaleLevels
	};
};
