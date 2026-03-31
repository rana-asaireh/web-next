import {useEffect, useRef} from 'react';
import {useFormContext, useWatch} from 'react-hook-form';

export const useGraduateBulkSelection = ({
	pageIds
}: {
	pageIds?: string[];
}): {
	selectedIds: string[];
	isSelectAllPages: boolean;
	clearSelection: () => void;
} => {
	const {setValue, control} = useFormContext();
	const listCheckboxCards = useWatch({
		control,
		name: 'listCheckboxCards',
		defaultValue: []
	});
	const selectFirstPage = useWatch({control, name: 'selectFirstPage', defaultValue: []});
	const selectAllPages = useWatch({control, name: 'selectAllPages', defaultValue: []});
	const isSelectAllPages = !!selectAllPages.length;
	const isSelectFirstPage = !!selectFirstPage.length;

	const prevStates = useRef({
		listCheckboxCards,
		isSelectFirstPage,
		isSelectAllPages,
		pageIds
	});

	const clearSelection = () => {
		setValue('listCheckboxCards', []);
		setValue('selectFirstPage', []);
		setValue('selectAllPages', []);
	};

	const handleSelectionSync = () => {
		if (!pageIds) return;

		const prev = prevStates.current;
		const isListFull = listCheckboxCards.length === pageIds.length && pageIds.length > 0;
		const didPageChange = JSON.stringify(prev.pageIds) !== JSON.stringify(pageIds);

		if (didPageChange) {
			clearSelection();
		} else if (prev.isSelectAllPages !== isSelectAllPages) {
			if (isSelectAllPages) {
				setValue('listCheckboxCards', pageIds);
				setValue('selectFirstPage', ['selectFirstPage']);
			} else {
				clearSelection();
			}
		} else if (prev.isSelectFirstPage !== isSelectFirstPage) {
			if (isSelectFirstPage) {
				setValue('listCheckboxCards', pageIds);
			} else if (isListFull) {
				clearSelection();
			}
		} else if (JSON.stringify(prev.listCheckboxCards) !== JSON.stringify(listCheckboxCards)) {
			if (isListFull) {
				setValue('selectFirstPage', ['selectFirstPage']);
			} else {
				setValue('selectFirstPage', []);
				setValue('selectAllPages', []);
			}
		}

		prevStates.current = {
			listCheckboxCards,
			isSelectFirstPage,
			isSelectAllPages,
			pageIds
		};
	};

	useEffect(() => {
		handleSelectionSync();
	}, [listCheckboxCards, selectFirstPage, selectAllPages, pageIds]);

	return {
		selectedIds: listCheckboxCards,
		isSelectAllPages,
		clearSelection
	};
};
