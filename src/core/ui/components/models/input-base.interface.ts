import {InputSchema, Size} from './input-base.type';
import {InputType} from '@core/ui/components/models/input-base.type';
import {IJbValidationRule} from './validations.type';
import {ReactNode} from 'react';
import {Variant} from '@core/ui/components/jb-button/models/jb-button.type';

export interface IInputBase<T> {
	inputType?: InputType;
	name: string; //should be unique
	errorFieldPrefix?: string;
	label?: string;
	value?: T | T[];
	size?: Size;
	isDirty?: boolean;
	radius?: Size;
	disabled?: boolean;
	leftSection?: React.ReactNode;
	rightSection?: React.ReactNode;
	placeholder?: string;
	description?: string;
	valuePath?: string;
	error?: React.ReactNode;
	validations?: IJbValidationRule[];
	columnsSpan?: number | object;
	children?: InputSchema[];
	component?: React.FC<{schema: InputSchema}>;
	textLimit?: number;
	variant?: Variant;
	isDebounced?: boolean;
	fetchByApi?: string;
}

export interface IJbOption {
	id: string;
	value?: string;
	label: string | ReactNode;
	disabled?: boolean;
}
