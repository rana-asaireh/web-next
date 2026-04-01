import {ValuesTypes} from '@bloovo/web-core/ui';
import {useEffect} from 'react';
import {useFormContext, useWatch} from 'react-hook-form';

export const useGraduateBulkSelection = ({
	pageIds
}: {
	pageIds?: string[];
}): {
	selectedIds: string[];
	isSelectAllPages: boolean;
	clearSelection: () => void;
	handleInputChange: ({inputValue, inputName}: {inputValue?: ValuesTypes; inputName: string}) => void;
} => {
	const {setValue, control, getValues} = useFormContext();
	const listCheckboxCards = useWatch({control, name: 'listCheckboxCards', defaultValue: []});
	const selectAllPages = useWatch({control, name: 'selectAllPages', defaultValue: []});

	const clearSelection = () => {
		setValue('listCheckboxCards', []);
		setValue('selectFirstPage', []);
		setValue('selectAllPages', []);
	};

	const handleInputChange = ({inputValue, inputName}: {inputValue?: ValuesTypes; inputName: string}) => {
		if (!pageIds?.length) return;

		if ((inputValue as string[])?.length) {
			setValue('listCheckboxCards', pageIds);
			if (inputName === 'selectAllPages') setValue('selectFirstPage', ['selectFirstPage']);
		} else {
			clearSelection();
		}
	};

	useEffect(() => {
		if (!pageIds?.length) return;

		const isListFull = listCheckboxCards.length === pageIds.length;
		const selectFirst = getValues('selectFirstPage');

		if (isListFull && !selectFirst?.length) setValue('selectFirstPage', ['selectFirstPage']);
		else if (!isListFull && selectFirst?.length) {
			setValue('selectFirstPage', []);
			setValue('selectAllPages', []);
		}
	}, [listCheckboxCards.length, pageIds]);

	const pageIdsKey = JSON.stringify(pageIds);
	useEffect(() => {
		if (pageIdsKey) clearSelection();
	}, [pageIdsKey]);

	return {
		selectedIds: listCheckboxCards,
		isSelectAllPages: !!selectAllPages.length,
		clearSelection,
		handleInputChange
	};
};
