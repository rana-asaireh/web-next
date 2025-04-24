import {
	IInputBase,
	IJbOption
} from '@core/ui/components/models/input-base.interface';
import {FlexDirection, Size} from '@core/ui/components/models/input-base.type';
import {ReactElement} from 'react';
import {CheckboxComponentType} from './jb-checkbox.type';

export interface IJbCheckbox extends IInputBase<string[]> {
	value?: string[];
	options?: IJbCheckboxOption[];
	direction?: FlexDirection;
	spacing?: Size;
	type?: CheckboxComponentType;
	isFilterInput?: boolean;
	checkboxSpan?: number | object;
	iconLabel?: ReactElement;
}

export interface IJbCheckboxOption extends Omit<IJbOption, 'label'> {
	label: React.ReactNode;
	optionDescription?: string;
	indeterminate?: boolean;
	checked?: boolean;
	shouldSelect?: string[];
	shouldUnSelect?: string[];
}
