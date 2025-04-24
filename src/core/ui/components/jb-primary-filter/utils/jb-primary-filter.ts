import {
	IEnableFieldAndSetMaxMin,
	IFilterFieldAction,
	IJbPrimaryFiltersSchema
} from '../models/jb-primary-filter.interface';

export const enableAndSetMaxMin = ({
	fieldValue,
	filter
}: IEnableFieldAndSetMaxMin): IJbPrimaryFiltersSchema => {
	return {
		...filter,
		disabled: !fieldValue,
		min: 0,
		max: Number(fieldValue) || 100
	};
};

export const getSpecificFilterAction = ({
	actions,
	requiredActionName
}: {
	actions: IFilterFieldAction[];
	requiredActionName: string;
}): IFilterFieldAction | undefined => {
	return actions?.find((action) => action.name === requiredActionName);
};
