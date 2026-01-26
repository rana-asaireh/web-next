import {FieldValues, Control, UseFormSetValue, FieldArrayWithId, ArrayPath} from 'react-hook-form';
import {ITranslateFunction} from '@bloovo/web-core/models';

export interface IApproverLevelDropdownConfig {
	api: string;
	searchTermKey: string;
}

export interface IMultiSelectionDropdownApproversProps<T extends FieldValues = FieldValues> {
	name: string;
	counterName: string;
	control: Control<T>;
	appendValue?: Record<string, unknown>;
	label: string;
	required?: boolean;
	dropdownConfig?: IApproverLevelDropdownConfig;
	setValue: UseFormSetValue<T>;
	t: ITranslateFunction;
}

export interface IMultiSelectionDropdownApproversReturn<T extends FieldValues = FieldValues> {
	fields: FieldArrayWithId<T, ArrayPath<T>>[];
	counterValue: number;
	handleIncrement: () => void;
	handleDecrement: () => void;
	t: ITranslateFunction;
}

export interface IApproverStage {
	admins: (string | {_id: string})[];
	order?: number;
}
