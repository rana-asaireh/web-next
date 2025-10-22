import {Grid} from '@mantine/core';
import {AddCriteriaItem} from '@settings/_lib/components/sorting-criteria/add-criteria-item';
import {SelectedCriteriasList} from '@settings/_lib/components/sorting-criteria/selected-criterias-list';
import {useSortingCriteriaList} from '@settings/_lib/hooks/use-sorting-criteria-list';
import {useSortingCriteriaAdd} from '@settings/_lib/hooks/use-sorting-criteria-add';
import React from 'react';

export const SortingCriteriaWrapper = (): React.ReactElement => {
	const {inputSchema, methods, onSubmit, criteriaItem} =
		useSortingCriteriaAdd();
	const {
		criteriaItems,
		setCriteriaItems,
		deleteItem,
		onSubmitList,
		listMethods,
		inputListSchema
	} = useSortingCriteriaList({criteriaItem});

	return (
		<Grid gutter="lg" h="100vh">
			<AddCriteriaItem
				onSubmit={onSubmit}
				methods={methods}
				inputSchema={inputSchema}
			/>

			<SelectedCriteriasList
				criteriaItems={criteriaItems}
				setCriteriaItems={setCriteriaItems}
				criteriaItem={criteriaItem}
				listMethods={listMethods}
				inputListSchema={inputListSchema}
				deleteItem={deleteItem}
				onSubmitList={onSubmitList}
			/>
		</Grid>
	);
};
