import {useCallback, useMemo} from 'react';
import {Control, FieldValues, UseFormSetValue, useWatch} from 'react-hook-form';
import {
	IExportableField,
	IUseExportableFieldsListActionsReturn
} from '@settings/_lib/models/exportable-fields.interface';

/**
 * @description
 * Handles inclusion/exclusion logic for exportable fields with full reactivity.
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
	const allFields = [...includedList, ...excludedList];

	/**
	 * Watch every checkbox field individually
	 * This ensures component re-renders when any checkbox changes.
	 */
	const watchedValues = useWatch({
		control,
		name: allFields.map((field) => `exportable_field_${field._id}`)
	});

	/**
	 * Build a Set of all selected field IDs (flattened in one line)
	 */
	const selectedIds = useMemo(() => {
		return new Set(watchedValues?.flatMap((value) => (Array.isArray(value) ? value : [])).filter(Boolean));
	}, [watchedValues]);

	/** set boolean flags for selected items in the included list & excluded list */
	const hasSelectedIncluded = useMemo(
		() => includedList.some((item) => selectedIds.has(item._id)),
		[selectedIds, includedList]
	);
	const hasSelectedExcluded = useMemo(
		() => excludedList.some((item) => selectedIds.has(item._id)),
		[selectedIds, excludedList]
	);

	const move = useCallback(
		(type: 'EXCLUDE_ALL' | 'EXCLUDE_SELECTED' | 'INCLUDE_SELECTED' | 'INCLUDE_ALL') => {
			let nextIncluded: IExportableField[] = [];
			let nextExcluded: IExportableField[] = [];
			const movedIds: string[] = [];

			const pushInc = (item: IExportableField) => nextIncluded.push({...item, is_exportable: true});
			const pushExc = (item: IExportableField) => nextExcluded.push({...item, is_exportable: false});

			switch (type) {
				case 'EXCLUDE_ALL':
					nextExcluded = [...includedList, ...excludedList].map((item) => ({
						...item,
						is_exportable: false
					}));
					allFields.forEach((item) => {
						if (selectedIds.has(item._id)) movedIds.push(item._id);
					});
					break;

				case 'INCLUDE_ALL':
					nextIncluded = [...includedList, ...excludedList].map((item) => ({
						...item,
						is_exportable: true
					}));
					allFields.forEach((item) => {
						if (selectedIds.has(item._id)) movedIds.push(item._id);
					});
					break;

				case 'EXCLUDE_SELECTED':
					includedList.forEach((item) => {
						if (selectedIds.has(item._id)) {
							pushExc(item);
							movedIds.push(item._id);
						} else {
							pushInc(item);
						}
					});
					nextExcluded.push(...excludedList);
					break;

				case 'INCLUDE_SELECTED':
					excludedList.forEach((item) => {
						if (selectedIds.has(item._id)) {
							pushInc(item);
							movedIds.push(item._id);
						} else {
							pushExc(item);
						}
					});
					nextIncluded.push(...includedList);
					break;
			}

			nextIncluded = nextIncluded.map((item, idx) => ({
				...item,
				order: idx + 1
			}));

			setIncludedList(nextIncluded);
			setExcludedList(nextExcluded);

			// Uncheck moved fields
			movedIds.forEach((id) => setValue(`exportable_field_${id}`, undefined));
		},
		[includedList, excludedList, selectedIds]
	);

	return {
		excludeAll: useCallback(() => move('EXCLUDE_ALL'), [move]),
		excludeSelected: useCallback(() => move('EXCLUDE_SELECTED'), [move]),
		includeSelected: useCallback(() => move('INCLUDE_SELECTED'), [move]),
		includeAll: useCallback(() => move('INCLUDE_ALL'), [move]),
		hasSelectedIncluded,
		hasSelectedExcluded
	};
};
