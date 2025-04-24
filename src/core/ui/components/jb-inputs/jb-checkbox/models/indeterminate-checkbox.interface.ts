import {ReactNode} from 'react';

export interface IUseIndeterminateCheckbox {
	values: IIndeterminateCheckboxValue[];
	allChecked: boolean;
	allDisabled: boolean;
	indeterminate: boolean;
	handleChange: (checked: boolean) => void;
	handleOptionChange: ({
		index,
		isChecked
	}: {
		index: number;
		isChecked: boolean;
	}) => void;
}

export interface IIndeterminateCheckboxValue {
	label: ReactNode;
	value: string;
	checked?: boolean;
	key: string;
	description: string;
	disabled: boolean;
	shouldSelect: string[];
}
