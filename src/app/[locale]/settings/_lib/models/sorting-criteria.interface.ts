import {SubmitHandler} from 'react-hook-form';
import {Dispatch, SetStateAction} from 'react';

export interface ISortingCriteriaItem {
	name: string | null;
	percent: number | string;
}

export interface ISortingCriteriaSubmitData {
	criteria: ISortingCriteriaItem[];
}
export interface ISortingCriteriaListReturns {
	setShowTotalMessage: Dispatch<SetStateAction<boolean>>;
	showTotalMessage: boolean;
	onSubmitList: SubmitHandler<ISortingCriteriaSubmitData>;
	isLoading: boolean;
	selectedSortingCriteria?: ISortingCriteriaItem[];
	sortingCriteria?: ISortingCriteriaItem[];
}
