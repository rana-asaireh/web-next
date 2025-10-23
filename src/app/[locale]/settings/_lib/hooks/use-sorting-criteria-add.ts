import {getAddSortingCriteriaFormSchema} from '@settings/_lib/utils/add-sorting-criteria-form-schema';
import {useLocale, useTranslations} from 'next-intl';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {
	ISortingCriteriaAdd,
	ISortingCriteriaItem
} from '@settings/_lib/models/sorting-criteria.interface';
import {useState} from 'react';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {SORTING_CRITERIA_LINKS} from '@settings/_lib/constants/api';

export const useSortingCriteriaAdd = (): ISortingCriteriaAdd => {
	const t = useTranslations('sorting_criteria');
	const locale = useLocale();
	const {data: selectedSortingCriteria} = useKbFetch<ISortingCriteriaItem[]>({
		url: SORTING_CRITERIA_LINKS.GET_SORTING_CRITERIA_API
	});
	const [criteriaItem, setCriteriaItem] = useState<ISortingCriteriaItem>(
		undefined!
	);
	const inputSchema = getAddSortingCriteriaFormSchema({t, locale});
	const methods = useZodForm<ISortingCriteriaItem>({
		inputSchema
	});

	const onSubmit = (data: ISortingCriteriaItem) => {
		const newAddedItem = selectedSortingCriteria?.filter(
			(item) => item._id === data?.name
		)[0];

		setCriteriaItem({
			...newAddedItem,
			percent: data.percent
		} as ISortingCriteriaItem);
		methods.reset({});
	};

	return {
		inputSchema,
		methods,
		onSubmit,
		criteriaItem
	};
};
