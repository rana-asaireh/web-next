import {ISortingCriteriaItem, ISortingCriteriaListReturns, ISortingCriteriaSubmitData} from '@settings/_lib/models/sorting-criteria.interface';
import {SORTING_CRITERIA_API_LINKS} from '@settings/_lib/constants/api';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {useTranslations} from 'next-intl';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {useState} from 'react';
import {useDebouncedCallback} from '@mantine/hooks';
import {UseFormReturn} from 'react-hook-form';

export const useSortingCriteriaList = ({methodsListForm}: {methodsListForm: UseFormReturn<ISortingCriteriaSubmitData>}): ISortingCriteriaListReturns => {
	const [showTotalPercentMessage, setShowTotalPercentMessage] = useState<boolean>(false);
	const [submitLoading, setSubmitLoading] = useState<boolean>(false);
	const t = useTranslations('sorting_criteria');
	const {data: selectedSortingCriteria, isLoading} = useKbFetch<ISortingCriteriaItem[]>({
		url: SORTING_CRITERIA_API_LINKS.GET_SELECTED_SORTING_CRITERIA_API
	});
	const {data: sortingCriteria} = useKbFetch<ISortingCriteriaItem[]>({
		url: SORTING_CRITERIA_API_LINKS.GET_SORTING_CRITERIA_API
	});

	const onSubmitList = async (data: ISortingCriteriaSubmitData) => {
		setSubmitLoading(true);
		try {
			await kbFetch(SORTING_CRITERIA_API_LINKS.GET_SORTING_CRITERIA_API, {
				method: 'PUT',
				payload: data?.criteria
			});
			showSuccessToast({
				message: t('scoring_criterias_successfully_updated')
			});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [`${SORTING_CRITERIA_API_LINKS.GET_SELECTED_SORTING_CRITERIA_API}`]
			});
		} catch {
			setSubmitLoading(false);
		} finally {
			setSubmitLoading(false);
		}
	};
	const onInputChange = useDebouncedCallback(() => {
		const keyValue = methodsListForm.getValues('criteria') || [];
		methodsListForm.setValue('criteria', keyValue);
	}, 500);

	return {
		onSubmitList,
		isLoading,
		selectedSortingCriteria,
		showTotalPercentMessage,
		setShowTotalPercentMessage,
		sortingCriteria,
		submitLoading,
		onInputChange
	};
};
