import {Grid} from '@mantine/core';
import {AddCriteriaItem} from '@settings/_lib/components/sorting-criteria/add-criteria-item';
import {SelectedSortingCriteriasList} from '@settings/_lib/components/sorting-criteria/selected-sorting-criterias-list';
import React, {useEffect, useState} from 'react';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useFieldArray} from 'react-hook-form';
import {useSortingCriteriaList} from '@settings/_lib/hooks/sorting-criteria/use-sorting-criteria-list';
import {getInputSchemaListItem} from '@settings/_lib/utils/sorting-criteria/sorting-criteria-form-schema';
import {useTranslations} from 'next-intl';
import {ISortingCriteriaSubmitData} from '@settings/_lib/models/sorting-criteria.interface';

export const SortingCriteriaWrapper = (): React.ReactElement => {
	const t = useTranslations('sorting_criteria');
	const [showTotalPercentMessage, setShowTotalPercentMessage] = useState<boolean>(false);
	const inputSchema = getInputSchemaListItem({t});
	const methodsListForm = useZodForm<ISortingCriteriaSubmitData>({
		inputSchema
	});
	const {selectedSortingCriteria, sortingCriteria, isLoading} = useSortingCriteriaList({
		methodsListForm,
		setShowTotalPercentMessage
	});
	const {append, fields, remove} = useFieldArray({
		control: methodsListForm.control,
		name: 'criteria'
	});
	useEffect(() => {
		methodsListForm.reset({});
		let total = 0;
		selectedSortingCriteria?.forEach((item) => {
			total += Number(item?.percent);
			append({name: item.name, percent: item.percent});
		});
		if (total !== 100) {
			setShowTotalPercentMessage(true);
		} else {
			setShowTotalPercentMessage(false);
		}
	}, [selectedSortingCriteria]);

	return (
		<Grid gutter="lg">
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
					setShowTotalPercentMessage={setShowTotalPercentMessage}
				/>
			)}
		</Grid>
	);
};
