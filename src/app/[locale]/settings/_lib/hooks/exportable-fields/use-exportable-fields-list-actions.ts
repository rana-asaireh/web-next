'use client';

import {useCallback, useMemo} from 'react';
import {Control, FieldValues, UseFormSetValue, useWatch} from 'react-hook-form';
import {
	IExportableField,
	IUseExportableFieldsListActionsReturn
} from '@settings/_lib/models/exportable-fields.interface';

/**
 * @description
 * High-performance movement logic (complexity reduced).
 * Only one loop per list for selective movement.
 */
export const useExportableFieldsListActions = ({
	includedList,
	excludedList,
	control,
	setIncludedList,
	setExcludedList,
	setValue
}: {
	includedList: IExportableField[];
	excludedList: IExportableField[];
	control: Control<FieldValues, unknown, FieldValues>;
	setIncludedList: React.Dispatch<React.SetStateAction<IExportableField[]>>;
	setExcludedList: React.Dispatch<React.SetStateAction<IExportableField[]>>;
	setValue: UseFormSetValue<FieldValues>;
}): IUseExportableFieldsListActionsReturn => {
	const selectedIds: string[] =
		useWatch<FieldValues>({control, name: 'exportable_field'}) || [];
	const selected = useMemo(() => new Set(selectedIds), [selectedIds]);

	// Disabled logic:
	// - Exclude Selected should be enabled only if some selected are in INCLUDED
	// - Include Selected should be enabled only if some selected are in EXCLUDED
	const canExcludeSelected = useMemo(
		() => includedList.some((item) => selected.has(item._id)),
		[includedList, selected]
	);

	const canIncludeSelected = useMemo(
		() => excludedList.some((item) => selected.has(item._id)),
		[excludedList, selected]
	);

	const move = useCallback(
		(
			type:
				| 'EXCLUDE_ALL'
				| 'EXCLUDE_SELECTED'
				| 'INCLUDE_SELECTED'
				| 'INCLUDE_ALL'
		) => {
			let nextIncluded: IExportableField[] = [];
			let nextExcluded: IExportableField[] = [];

			const pushInc = (item: IExportableField) =>
				nextIncluded.push({...item, is_exportable: true});

			const pushExc = (item: IExportableField) =>
				nextExcluded.push({...item, is_exportable: false});

			switch (type) {
				case 'EXCLUDE_ALL':
					nextExcluded = [...includedList, ...excludedList].map(
						(item) => ({
							...item,
							is_exportable: false
						})
					);
					break;

				case 'INCLUDE_ALL':
					nextIncluded = [...includedList, ...excludedList].map(
						(item) => ({
							...item,
							is_exportable: true
						})
					);
					break;

				case 'EXCLUDE_SELECTED':
					// guard: nothing to do if no eligible selection in INCLUDED
					if (!canExcludeSelected) return;
					includedList.forEach((item) =>
						selected.has(item._id) ? pushExc(item) : pushInc(item)
					);
					nextExcluded.push(...excludedList);
					break;

				case 'INCLUDE_SELECTED':
					// guard: nothing to do if no eligible selection in EXCLUDED
					if (!canIncludeSelected) return;
					excludedList.forEach((item) =>
						selected.has(item._id) ? pushInc(item) : pushExc(item)
					);
					nextIncluded.push(...includedList);
					break;
			}

			// Only reorder included fields
			nextIncluded = nextIncluded.map((item, idx) => ({
				...item,
				order: idx + 1
			}));

			setIncludedList(nextIncluded);
			setExcludedList(nextExcluded);

			// reset form selection state
			setValue('exportable_field', []);
		},
		[
			includedList,
			excludedList,
			selected,
			canExcludeSelected,
			canIncludeSelected,
			setIncludedList,
			setExcludedList,
			setValue
		]
	);

	return {
		excludeAll: useCallback(() => move('EXCLUDE_ALL'), [move]),
		excludeSelected: useCallback(() => move('EXCLUDE_SELECTED'), [move]),
		includeSelected: useCallback(() => move('INCLUDE_SELECTED'), [move]),
		includeAll: useCallback(() => move('INCLUDE_ALL'), [move]),
		canExcludeSelected,
		canIncludeSelected
	};
};
