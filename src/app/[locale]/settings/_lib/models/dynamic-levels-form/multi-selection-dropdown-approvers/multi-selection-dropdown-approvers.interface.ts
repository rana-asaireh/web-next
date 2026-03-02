import {Control, UseFormSetValue, FieldArrayWithId, FieldValues} from 'react-hook-form';
import {ITranslateFunction} from '@bloovo/web-core/models';

export interface IApproverLevelDropdownConfig {
	api: string;
	searchTermKey: string;
}

export interface IApproverStage {
	admins: (string | {_id: string})[];
	order?: number;
}

export interface IMultiSelectionDropdownApproversProps {
	name: string;
	counterName: string;
	control: Control<FieldValues>;
	appendValue?: IApproverStage;
	label: string;
	required?: boolean;
	dropdownConfig?: IApproverLevelDropdownConfig;
	setValue: UseFormSetValue<FieldValues>;
	t: ITranslateFunction;
}

export interface IMultiSelectionDropdownApproversReturn {
	fields: FieldArrayWithId<FieldValues, string>[];
	counterValue: number;
	handleIncrement: () => void;
	handleDecrement: () => void;
	t: ITranslateFunction;
}
