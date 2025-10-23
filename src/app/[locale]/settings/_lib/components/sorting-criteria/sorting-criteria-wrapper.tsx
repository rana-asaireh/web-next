import {Grid} from '@mantine/core';
import {AddCriteriaItem} from '@settings/_lib/components/sorting-criteria/add-criteria-item';
import {SelectedCriteriasList} from '@settings/_lib/components/sorting-criteria/selected-criterias-list';
import {useSortingCriteriaAdd} from '@settings/_lib/hooks/use-sorting-criteria-add';
import React from 'react';

export const SortingCriteriaWrapper = (): React.ReactElement => {
	const {inputSchema, methods, onSubmit, criteriaItem} =
		useSortingCriteriaAdd();

	return (
		<Grid gutter="lg" h="100vh">
			<AddCriteriaItem
				onSubmit={onSubmit}
				methods={methods}
				inputSchema={inputSchema}
			/>

			<SelectedCriteriasList criteriaItem={criteriaItem} />
		</Grid>
	);
};
