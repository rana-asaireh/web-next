import {FieldArrayWithId, SubmitHandler, UseFieldArrayRemove, UseFormReturn} from 'react-hook-form';
import React, {Dispatch, SetStateAction} from 'react';
import {InputSchema} from '@bloovo/web-core/ui';
import {ITranslateFunction} from '@bloovo/web-core/models';

export interface ISortingCriteriaItem {
	name: string | null;
	percent: number | string;
}

export interface ISortingCriteriaSubmitData {
	criteria: ISortingCriteriaItem[];
}
export interface ISortingCriteriaListReturns {
	setShowTotalPercentMessage: Dispatch<SetStateAction<boolean>>;
	showTotalPercentMessage: boolean;
	onSubmitList: SubmitHandler<ISortingCriteriaSubmitData>;
	isLoading: boolean;
	selectedSortingCriteria?: ISortingCriteriaItem[];
	sortingCriteria?: ISortingCriteriaItem[];
	submitLoading: boolean;
	handleSetShowTotalPercentMessage: () => void;
}
export interface ISortingCriteriaItemProps {
	appendItem: ({name, percent}: ISortingCriteriaItem) => void;
	showTotalPercentMessage: boolean;
	fields: FieldArrayWithId<{criteria: ISortingCriteriaItem[]}>[];
	sortingCriteria?: ISortingCriteriaItem[];
	isLoading: boolean;
}

export interface ISortingCriteriaGetFieldsProps {
	schema?: InputSchema;
	index: number;
	key: string;
	t: ITranslateFunction;
}
export interface ISortingCriteriaSubmitProps {
	getFieldArray: ({schema, index, key, t}: ISortingCriteriaGetFieldsProps) => InputSchema;
}
export interface ISelectedSortingCriteriasListProps {
	fields: FieldArrayWithId<{criteria: ISortingCriteriaItem[]}>[];
	remove: UseFieldArrayRemove;
	methodsListForm: UseFormReturn<ISortingCriteriaSubmitData>;
	showTotalPercentMessage: boolean;
	setShowTotalPercentMessage: React.Dispatch<React.SetStateAction<boolean>>;
}
