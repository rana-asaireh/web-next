import {useEffect, useState} from 'react';
import {
	ISortingCriteriaItem,
	ISortingCriteriaListReturns
} from '@settings/_lib/models/sorting-criteria.interface';
import {SORTING_CRITERIA_LINKS} from '@settings/_lib/constants/api';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {InputSchema} from '@bloovo/web-core/ui';
import {useLocale, useTranslations} from 'next-intl';
import {Errors, LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {
	kbFetch,
	prepareFormData,
	showDangerToast,
	showSuccessToast
} from '@bloovo/web-core/utils';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';

export const useSortingCriteriaList = ({
	criteriaItem
}: {criteriaItem?: ISortingCriteriaItem} = {}): ISortingCriteriaListReturns => {
	const [criteriaItems, setCriteriaItems] = useState<ISortingCriteriaItem[]>(
		[]
	);
	const t = useTranslations('sorting_criteria');
	const local = useLocale() as LANGUAGES_ABBREVIATION;
	const {data: selectedSortingCriteria, isLoading} = useKbFetch<
		ISortingCriteriaItem[]
	>({
		url: SORTING_CRITERIA_LINKS.GET_SELECTED_SORTING_CRITERIA_API
	});
	const inputListSchema = [
		{
			inputType: INPUT_TYPE.NUMBER,
			name: 'percent',
			placeholder: t('enter'),
			// validations: [
			// 	{
			// 		rule: 'required'
			// 	}
			// ],
			max: 100,
			min: 0
		}
	] as InputSchema[];
	useEffect(() => {
		if (selectedSortingCriteria) {
			if (criteriaItem) {
				setCriteriaItems([...selectedSortingCriteria, criteriaItem]);
			} else {
				setCriteriaItems(selectedSortingCriteria);
			}
		}
	}, [criteriaItem, selectedSortingCriteria]);

	const methods = useZodForm<ISortingCriteriaItem[]>({
		inputSchema: inputListSchema
	});

	useEffect(() => {
		if (criteriaItems) {
			prepareFormData(criteriaItems, local, '');
			methods.reset(criteriaItems);
			methods.clearErrors();
		} else {
			methods.reset([]);
		}
	}, [criteriaItems, local, methods]);
	const onSubmitList = async (data: ISortingCriteriaItem[]) => {
		try {
			await kbFetch(SORTING_CRITERIA_LINKS.GET_SORTING_CRITERIA_API, {
				method: 'PUT',
				payload: data
			});
			showSuccessToast({
				message: t('reminders_created_successfully')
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

	const deleteItem = ({item}: {item: ISortingCriteriaItem}) => {
		const filteredItems = criteriaItems.filter((i) => i.name !== item.name);
		setCriteriaItems(filteredItems);
	};

	return {
		criteriaItems,
		setCriteriaItems,
		methods,
		inputListSchema,
		onSubmitList,
		deleteItem,
		isLoading
	};
};
