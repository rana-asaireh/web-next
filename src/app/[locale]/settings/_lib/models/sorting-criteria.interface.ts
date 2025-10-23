import {InputSchema} from '@bloovo/web-core/ui';
import {SubmitHandler, UseFormReturn} from 'react-hook-form';

export interface ISortingCriteriaList {
	criteriaItems: ISortingCriteriaItem[];
	setCriteriaItems: (data: ISortingCriteriaItem[]) => void;
}

export interface ISortingCriteriaItem {
	name: string;
	percent: number;
	id: string;
	_id: string;
}
export interface ISortingCriteriaAdd {
	inputSchema: InputSchema[];
	methods: UseFormReturn<ISortingCriteriaItem>;
	onSubmit: SubmitHandler<ISortingCriteriaItem>;
	criteriaItem?: ISortingCriteriaItem;
}
export interface ISortingCriteriaListProps {
	criteriaItem?: ISortingCriteriaItem;
}
export interface ISortingCriteriaListReturns {
	criteriaItems: ISortingCriteriaItem[];
	setCriteriaItems: (data: ISortingCriteriaItem[]) => void;
	deleteItem: ({item}: {item: ISortingCriteriaItem}) => void;
	onSubmitList: SubmitHandler<ISortingCriteriaItem[]>;
	inputListSchema: InputSchema[];
	methods: UseFormReturn<ISortingCriteriaItem[]>;
	criteriaItem?: ISortingCriteriaItem;
}
