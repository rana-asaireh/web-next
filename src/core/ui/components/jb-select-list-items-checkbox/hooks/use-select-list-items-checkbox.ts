import {useState} from 'react';
import {useFormContext} from 'react-hook-form';
import {ISelections} from '@core/ui/components/jb-select-list-items-checkbox/models/jb-select-list-items-checkbox.interface';

const useSelectListItemsCheckbox = (): {
	manageCardCheckboxSelection: ({
		listIds,
		limitItems,
		page
	}: {
		listIds?: string[];
		limitItems?: number;
		page?: number;
	}) => void;
	resetSelections: (withSelectAllPages?: boolean) => void;
} => {
	const {setValue: setListCheckboxesValue, watch} = useFormContext();
	const [listCheckboxCards, selectFirstPage, selectAllPages] = watch([
		'listCheckboxCards',
		'selectFirstPage',
		'selectAllPages'
	]);
	const [isFirstPageSelected, setSelectFirstState] = useState<boolean>(false);
	const [numberOfPage, setNumberOfPage] = useState<number>();
	const [limitItemsOfPage, setLimitItemsOfPage] = useState<number>();
	const [isSelectAllPagesSelectedState, setSelectAllPagesSelectedState] =
		useState<boolean>(false);

	const resetSelections = (withSelectAllPages = true): void => {
		setListCheckboxesValue('selectAllPages', []);
		setListCheckboxesValue('selectFirstPage', []);
		setListCheckboxesValue('listCheckboxCards', []);
		setSelectFirstState(false);
		if (withSelectAllPages) {
			setSelectAllPagesSelectedState(false);
		}
	};
	const handleCurrentPageListItemSelection = ({
		currentPageListLength,
		isSelectAllCurrentPageCheckBoxSelected,
		listIds,
		selectedListCheckboxesLength
	}: ISelections): void => {
		const isSelectAllCurrentPage =
			currentPageListLength &&
			isSelectAllCurrentPageCheckBoxSelected &&
			!isFirstPageSelected;
		const isUncheckAllCurrentPage =
			currentPageListLength &&
			!isSelectAllCurrentPageCheckBoxSelected &&
			isFirstPageSelected;
		const isAllCheckboxesSelected =
			selectedListCheckboxesLength &&
			currentPageListLength &&
			selectedListCheckboxesLength === currentPageListLength &&
			!isSelectAllCurrentPageCheckBoxSelected;
		const isAllCheckboxesSelectedExceptOneCheckbox =
			selectedListCheckboxesLength !== currentPageListLength &&
			isSelectAllCurrentPageCheckBoxSelected;

		//When clicking "Select All" checkbox on the current page -> check all
		if (isSelectAllCurrentPage) {
			setSelectFirstState(true);
			setListCheckboxesValue('listCheckboxCards', listIds);
			//When clicking "Select All" checkbox on the current page -> uncheck all
		} else if (isUncheckAllCurrentPage) {
			setSelectFirstState(false);
			setListCheckboxesValue('listCheckboxCards', []);
			//When all checkboxes in all cards are selected -> check "Select Current Page"
		} else if (isAllCheckboxesSelected) {
			setListCheckboxesValue('selectFirstPage', ['selectFirstPage']);
			//When all checkboxes on the current page are selected, and one of them is deselected -> unchecked "Select Current Page"
		} else if (isAllCheckboxesSelectedExceptOneCheckbox) {
			setListCheckboxesValue('selectFirstPage', []);
			setSelectFirstState(false);
		}
	};

	const handleAllPagesListItemSelection = ({
		isSelectAllPagesCheckBoxSelected,
		page,
		listIds,
		selectedListCheckboxesLength,
		currentPageListLength
	}: ISelections): void => {
		const isAllPagesSelectedAndChangePage =
			isSelectAllPagesSelectedState &&
			!isSelectAllPagesCheckBoxSelected &&
			page === numberOfPage &&
			!listCheckboxCards?.length;
		const isSelectAllPages =
			isSelectAllPagesCheckBoxSelected && !isSelectAllPagesSelectedState;
		const isUncheckAllPages =
			!isSelectAllPagesCheckBoxSelected && isSelectAllPagesSelectedState;
		const isSelectAllPagesWithUnselectItem =
			isSelectAllPagesSelectedState &&
			selectedListCheckboxesLength !== currentPageListLength;

		//when all pages selected and change page
		if (isAllPagesSelectedAndChangePage) {
			setListCheckboxesValue('listCheckboxCards', listIds);
			setListCheckboxesValue('selectAllPages', ['selectAllPages']);
			setSelectAllPagesSelectedState(true);

			return;
		}
		//When clicking Select All pages checkbox  -> check all
		if (isSelectAllPages) {
			setListCheckboxesValue('listCheckboxCards', listIds);
			setSelectAllPagesSelectedState(true);

			return;
			//When clicking Select All pages checkbox  -> uncheck all
		} else if (isUncheckAllPages) {
			setSelectAllPagesSelectedState(false);
			setListCheckboxesValue('listCheckboxCards', []);

			return;
			//when all pages selected, and one of them is deselected -> unchecked "Select all Pages"
		} else if (isSelectAllPagesWithUnselectItem) {
			setSelectAllPagesSelectedState(false);
			setListCheckboxesValue('selectAllPages', []);
			setListCheckboxesValue('selectFirstPage', []);
			setSelectFirstState(false);
			setListCheckboxesValue('listCheckboxCards', []);
		}
	};
	const manageCardCheckboxSelection = ({
		listIds,
		limitItems,
		page
	}: {
		listIds?: string[];
		limitItems?: number;
		page?: number;
	}) => {
		if (!listIds?.length) return;
		const selectedListCheckboxesLength = listCheckboxCards?.length;
		const currentPageListLength = listIds?.length;
		const isSelectAllCurrentPageCheckBoxSelected =
			!!selectFirstPage?.length;
		const isSelectAllPagesCheckBoxSelected = !!selectAllPages?.length;

		//when change pages
		if (page !== numberOfPage) {
			setNumberOfPage(page);
			resetSelections(false);

			return;
		}
		//when change number of list items in dropdown , set limit Items and reset Selections
		if (limitItems !== limitItemsOfPage) {
			setLimitItemsOfPage(limitItems);
			resetSelections();

			return;
		}
		//in select all pages
		handleAllPagesListItemSelection({
			isSelectAllPagesCheckBoxSelected,
			page,
			listIds,
			selectedListCheckboxesLength,
			currentPageListLength
		});
		//in select current page
		handleCurrentPageListItemSelection({
			currentPageListLength,
			isSelectAllCurrentPageCheckBoxSelected,
			listIds,
			selectedListCheckboxesLength
		});
	};

	return {resetSelections, manageCardCheckboxSelection};
};

export default useSelectListItemsCheckbox;
