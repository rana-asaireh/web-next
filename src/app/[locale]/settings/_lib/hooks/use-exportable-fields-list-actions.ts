'use client';

import {useCallback} from 'react';
import {FieldValues, UseFormGetValues, UseFormSetValue} from 'react-hook-form';
import {
	IExportableField,
	IUseExportableFieldsListActionsReturn
} from '@settings/_lib/models/exportable-fields.interface';

/**
 * @description
 * Hook for handling bulk actions between included/excluded lists.
 * Reads selected checkboxes from react-hook-form.
 */
export const useExportableFieldsListActions = ({
	includedList,
	excludedList,
	setIncludedList,
	setExcludedList,
	getValues,
	setValue
}: {
	includedList: IExportableField[];
	excludedList: IExportableField[];
	setIncludedList: React.Dispatch<React.SetStateAction<IExportableField[]>>;
	setExcludedList: React.Dispatch<React.SetStateAction<IExportableField[]>>;
	getValues: UseFormGetValues<FieldValues>;
	setValue: UseFormSetValue<FieldValues>;
}): IUseExportableFieldsListActionsReturn => {
	/** Normalize list with proper order + exportable flag */
	const normalize = useCallback(
		({
			list,
			isExportable
		}: {
			list: IExportableField[];
			isExportable: boolean;
		}) =>
			list.map((item, index) => ({
				...item,
				is_exportable: isExportable,
				order: isExportable ? index + 1 : 0
			})),
		[]
	);

	/** Centralized movement helper */
	const move = useCallback(
		(
			type:
				| 'EXCLUDE_ALL'
				| 'EXCLUDE_SELECTED'
				| 'INCLUDE_SELECTED'
				| 'INCLUDE_ALL'
		) => {
			const selectedIds: string[] = getValues('exportable_field') || [];

			let newIncluded = [...includedList];
			let newExcluded = [...excludedList];

			switch (type) {
				case 'EXCLUDE_ALL': {
					newExcluded = normalize({
						list: [...includedList, ...excludedList],
						isExportable: false
					});
					newIncluded = [];
					break;
				}
				case 'EXCLUDE_SELECTED': {
					const selectedInc = includedList.filter((item) =>
						selectedIds.includes(item._id)
					);
					const notSelectedInc = includedList.filter(
						(item) => !selectedIds.includes(item._id)
					);
					newIncluded = normalize({
						list: notSelectedInc,
						isExportable: true
					});
					newExcluded = normalize({
						list: [...selectedInc, ...excludedList],
						isExportable: false
					});
					break;
				}

				case 'INCLUDE_SELECTED': {
					const selectedExc = excludedList.filter((item) =>
						selectedIds.includes(item._id)
					);
					const notSelectedExc = excludedList.filter(
						(item) => !selectedIds.includes(item._id)
					);
					newExcluded = normalize({
						list: notSelectedExc,
						isExportable: false
					});
					newIncluded = normalize({
						list: [...includedList, ...selectedExc],
						isExportable: true
					});
					break;
				}
				case 'INCLUDE_ALL': {
					newIncluded = normalize({
						list: [...includedList, ...excludedList],
						isExportable: true
					});
					newExcluded = [];
					break;
				}
			}

			setIncludedList(newIncluded);
			setExcludedList(newExcluded);

			// reset form selections
			setValue('exportable_field', []);
		},
		[
			includedList,
			excludedList,
			getValues,
			setValue,
			setIncludedList,
			setExcludedList,
			normalize
		]
	);

	return {
		excludeAll: useCallback(() => move('EXCLUDE_ALL'), [move]),
		excludeSelected: useCallback(() => move('EXCLUDE_SELECTED'), [move]),
		includeSelected: useCallback(() => move('INCLUDE_SELECTED'), [move]),
		includeAll: useCallback(() => move('INCLUDE_ALL'), [move])
	};
};
