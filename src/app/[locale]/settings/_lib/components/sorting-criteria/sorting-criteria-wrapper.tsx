import {Grid} from '@mantine/core';
import {AddCriteriaItem} from '@settings/_lib/components/sorting-criteria/add-criteria-item';
import {SelectedCriteriasList} from '@settings/_lib/components/sorting-criteria/selected-criterias-list';
import React, {useEffect} from 'react';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useFieldArray} from 'react-hook-form';
import {useSortingCriteriaList} from '@settings/_lib/hooks/use-sorting-criteria-list';
import {getInputSchemaListItem} from '@settings/_lib/utils/add-sorting-criteria-form-schema';
import {useTranslations} from 'next-intl';
import {
	ISortingCriteriaItem,
	ISortingCriteriaSubmitData
} from '@settings/_lib/models/sorting-criteria.interface';

export const SortingCriteriaWrapper = (): React.ReactElement => {
	const t = useTranslations('sorting_criteria');
	const inputSchema = getInputSchemaListItem({t});
	const {selectedSortingCriteria, setTotalPercentages, totalPercentages} =
		useSortingCriteriaList();
	const methodsListForm = useZodForm<ISortingCriteriaSubmitData>({
		inputSchema
	});
	const {append, fields, remove} = useFieldArray({
		control: methodsListForm.control,
		name: 'criteria'
	});
	useEffect(() => {
		methodsListForm.reset({});
		selectedSortingCriteria?.map((item) => {
			append({name: item.name, percent: item.percent});
		});
	}, [append, methodsListForm, selectedSortingCriteria]);

	useEffect(() => {
		const values =
			(methodsListForm.watch('criteria') as ISortingCriteriaItem[]) || [];
		setTotalPercentages(0);
		values?.map?.((item) => {
			if (item?.percent) {
				setTotalPercentages((prev) => prev + item?.percent);
			}
		});
	}, [methodsListForm, setTotalPercentages, fields]);

	return (
		<Grid gutter="lg" h="100vh">
			<AddCriteriaItem
				appendItem={append}
				totalPercentages={totalPercentages}
				fields={fields}
			/>

			<SelectedCriteriasList
				fields={fields}
				methodsListForm={methodsListForm}
				remove={remove}
			/>
		</Grid>
	);
};
