import {Control, UseFormSetValue, FieldArrayWithId, FieldValues} from 'react-hook-form';
import {ITranslateFunction} from '@bloovo/web-core/models';

export interface IApproverLevelDropdownConfig {
	api: string;
	searchTermKey: string;
}

export interface IMultiSelectionDropdownApproversProps {
	name: string;
	counterName: string;
	control: Control<FieldValues>;
	appendValue?: {admins: string[]; order?: number};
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
