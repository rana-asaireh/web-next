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
import React, {useEffect, useState} from 'react';
import {UseFormReturn} from 'react-hook-form';

export const useSortingCriteriaList = ({
	methodsListForm,
	setShowTotalPercentMessage
}: {
	methodsListForm: UseFormReturn<ISortingCriteriaSubmitData>;
	setShowTotalPercentMessage: React.Dispatch<React.SetStateAction<boolean>>;
}): ISortingCriteriaListReturns => {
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

	const handleSetShowTotalPercentMessage = () => {
		const values = methodsListForm.getValues('criteria') || [];
		let total = 0;
		values?.forEach?.((item) => {
			if (item?.percent) {
				total += Number(item?.percent);
			}
		});

		if (total !== 100) {
			setShowTotalPercentMessage(true);
		} else {
			setShowTotalPercentMessage(false);
		}
	};

	useEffect(() => {
		handleSetShowTotalPercentMessage();
	}, [methodsListForm.getValues('criteria')]);

	return {
		onSubmitList,
		isLoading,
		selectedSortingCriteria,
		sortingCriteria,
		submitLoading,
		handleSetShowTotalPercentMessage
	};
};
