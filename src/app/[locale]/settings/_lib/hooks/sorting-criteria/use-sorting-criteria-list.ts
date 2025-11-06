import {
	ISortingCriteriaItem,
	ISortingCriteriaListReturns,
	ISortingCriteriaSubmitData
} from '@settings/_lib/models/sorting-criteria.interface';
import {SORTING_CRITERIA_API_LINKS} from '@settings/_lib/constants/api';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {useTranslations} from 'next-intl';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {useState} from 'react';
import {useError} from '@bloovo/web-core/hooks';

export const useSortingCriteriaList = (): ISortingCriteriaListReturns => {
	const [showTotalMessage, setShowTotalMessage] = useState<boolean>(false);
	const {error, resetErrors, setErrors} = useError();
	const t = useTranslations('sorting_criteria');
	const {data: selectedSortingCriteria, isLoading} = useKbFetch<
		ISortingCriteriaItem[]
	>({
		url: SORTING_CRITERIA_API_LINKS.GET_SELECTED_SORTING_CRITERIA_API
	});
	const {data: sortingCriteria} = useKbFetch<ISortingCriteriaItem[]>({
		url: SORTING_CRITERIA_API_LINKS.GET_SORTING_CRITERIA_API
	});

	const onSubmitList = async (data: ISortingCriteriaSubmitData) => {
		try {
			resetErrors();
			await kbFetch(SORTING_CRITERIA_API_LINKS.GET_SORTING_CRITERIA_API, {
				method: 'PUT',
				payload: data?.criteria
			});
			showSuccessToast({
				message: t('scoring_criterias_successfully_updated')
			});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [
					`${SORTING_CRITERIA_API_LINKS.GET_SELECTED_SORTING_CRITERIA_API}`
				]
			});
		} catch (error) {
			setErrors(error as Error);
		}
	};

	return {
		onSubmitList,
		isLoading,
		selectedSortingCriteria,
		showTotalMessage,
		setShowTotalMessage,
		sortingCriteria,
		error
	};
};
