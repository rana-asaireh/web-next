import {Grid} from '@mantine/core';
import {AddCriteriaItem} from '@settings/_lib/components/sorting-criteria/add-criteria-item';
import {SelectedSortingCriteriasList} from '@settings/_lib/components/sorting-criteria/selected-sorting-criterias-list';
import React, {useEffect} from 'react';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useFieldArray} from 'react-hook-form';
import {useSortingCriteriaList} from '@settings/_lib/hooks/sorting-criteria/use-sorting-criteria-list';
import {getInputSchemaListItem} from '@settings/_lib/utils/sorting-criteria/sorting-criteria-form-schema';
import {useTranslations} from 'next-intl';
import {ISortingCriteriaSubmitData} from '@settings/_lib/models/sorting-criteria.interface';

export const SortingCriteriaWrapper = (): React.ReactElement => {
	const t = useTranslations('sorting_criteria');
	const inputSchema = getInputSchemaListItem({t});
	const {
		selectedSortingCriteria,
		setShowTotalPercentMessage,
		showTotalPercentMessage,
		sortingCriteria,
		isLoading
	} = useSortingCriteriaList();
	const methodsListForm = useZodForm<ISortingCriteriaSubmitData>({
		inputSchema
	});
	const {append, fields, remove} = useFieldArray({
		control: methodsListForm.control,
		name: 'criteria'
	});
	useEffect(() => {
		methodsListForm.reset({});
		selectedSortingCriteria?.forEach((item) => {
			append({name: item.name, percent: item.percent});
		});
	}, [append, methodsListForm, selectedSortingCriteria]);

	useEffect(() => {
		const values = methodsListForm.getValues('criteria') || [];
		let total = 0;
		values?.forEach?.((item) => {
			if (item?.percent) {
				total += Number(item?.percent);
			}
		});

		if (total != 100) {
			setShowTotalPercentMessage(true);
		} else {
			setShowTotalPercentMessage(false);
		}
	}, [methodsListForm, fields, setShowTotalPercentMessage]);

	return (
		<Grid gutter="lg" h="100vh">
			<AddCriteriaItem
				appendItem={append}
				showTotalPercentMessage={showTotalPercentMessage}
				fields={fields}
				sortingCriteria={sortingCriteria}
				isLoading={isLoading}
			/>
			{fields.length > 0 && (
				<SelectedSortingCriteriasList
					fields={fields}
					methodsListForm={methodsListForm}
					remove={remove}
					showTotalPercentMessage={showTotalPercentMessage}
				/>
			)}
		</Grid>
	);
};
