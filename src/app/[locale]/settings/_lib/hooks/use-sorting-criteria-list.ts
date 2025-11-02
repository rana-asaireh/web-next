import {
	ISortingCriteriaItem,
	ISortingCriteriaListReturns,
	ISortingCriteriaSubmitData
} from '@settings/_lib/models/sorting-criteria.interface';
import {SORTING_CRITERIA_LINKS} from '@settings/_lib/constants/api';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {useTranslations} from 'next-intl';
import {Errors} from '@bloovo/web-core/models';
import {
	kbFetch,
	showDangerToast,
	showSuccessToast
} from '@bloovo/web-core/utils';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {useState} from 'react';

export const useSortingCriteriaList = (): ISortingCriteriaListReturns => {
	const [showTotalMessage, setShowTotalMessage] = useState<boolean>(false);
	const t = useTranslations('sorting_criteria');
	const {data: selectedSortingCriteria, isLoading} = useKbFetch<
		ISortingCriteriaItem[]
	>({
		url: SORTING_CRITERIA_LINKS.GET_SELECTED_SORTING_CRITERIA_API
	});
	const {data: sortingCriteria} = useKbFetch<ISortingCriteriaItem[]>({
		url: SORTING_CRITERIA_LINKS.GET_SORTING_CRITERIA_API
	});

	const onSubmitList = async (data: ISortingCriteriaSubmitData) => {
		try {
			await kbFetch(SORTING_CRITERIA_LINKS.GET_SORTING_CRITERIA_API, {
				method: 'PUT',
				payload: data?.criteria
			});
			showSuccessToast({
				message: t('scoring_criterias_successfully_updated')
			});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [
					`${SORTING_CRITERIA_LINKS.GET_SELECTED_SORTING_CRITERIA_API}`
				]
			});
		} catch (error) {
			showDangerToast({
				title: (error as Errors)?.message,
				message: ''
			});
		}
	};

	return {
		onSubmitList,
		isLoading,
		selectedSortingCriteria,
		showTotalMessage,
		setShowTotalMessage,
		sortingCriteria
	};
};
