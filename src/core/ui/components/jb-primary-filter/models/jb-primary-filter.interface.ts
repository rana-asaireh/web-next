import {IJbOption} from '@core/ui/components/models/input-base.interface';
import {
	InputSchema,
	InputSchemaWithoutPrimaryFilter
} from '@core/ui/components/models/input-base.type';
import {
	FieldValues,
	UseFormReset,
	UseFormResetField,
	UseFormSetValue,
	UseFormWatch
} from 'react-hook-form';
import {PrimaryFilterActions} from './jb-primary-filter-actions.type';

export type IJbPrimaryFiltersSchema = InputSchemaWithoutPrimaryFilter & {
	accordianLabel: string;
	filterDependencies?: unknown;
	options?: IJbOption[];
	showMoreConfig?: {
		defaultLimit?: number;
	};
	isFilterInput?: boolean;
	multiselect?: boolean;
	type?: string;
	actions?: IFilterFieldAction[];
	affectedFields?: [{key: string; index: number}];
};

export interface IPrimaryFilterWrapper {
	searchParams: Record<string, string | string[]>;
	filterSchema: IJbPrimaryFiltersSchema[];
	apiLink: string;
	updateOnSubmit?: boolean;
}
export interface IFilterFieldAction {
	name: PrimaryFilterActions;
	params: {affectingField: string};
}

export interface IUseUpdateQueryParamsPayload {
	watch: UseFormWatch<FieldValues>;
	setValue: UseFormSetValue<FieldValues>;
	reset: UseFormReset<FieldValues>;
	fields: IJbPrimaryFiltersSchema[];
	updateOnSubmit?: boolean;
}

export interface IHandleFieldActions {
	watch: UseFormWatch<FieldValues>;
	resetField: UseFormResetField<FieldValues>;
	setFilterSchema: React.Dispatch<
		React.SetStateAction<IJbPrimaryFiltersSchema[]>
	>;
	fields: IJbPrimaryFiltersSchema[];
}

export interface IJbPrimaryFilterSection {
	filterSectionSchema: IJbPrimaryFiltersSchema;
	isOpen: boolean;
	handleSetLatestActiveFilter: ({
		filterName,
		filterSchema
	}: {
		filterName: string;
		filterSchema: InputSchema;
	}) => void;
}

export interface IHandleActions {
	actions: IFilterFieldAction[];
	value: string | number | string[] | number[];
	fields: IJbPrimaryFiltersSchema[];
	isShouldReset: boolean;
	resetField: UseFormResetField<FieldValues>;
	setFilterSchema: React.Dispatch<
		React.SetStateAction<IJbPrimaryFiltersSchema[]>
	>;
}

export interface IEnableFieldAndSetMaxMin {
	fieldValue?: string | number | string[] | number[];
	filter: IJbPrimaryFiltersSchema;
}
