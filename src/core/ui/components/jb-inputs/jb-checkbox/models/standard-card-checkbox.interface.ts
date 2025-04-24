import React, {ReactElement} from 'react';
import {IJbCheckboxOption} from '@core/ui/components/jb-inputs/jb-checkbox/models/jb-checkbox.interface';
import {FlexDirection, Size} from '@core/ui/components/models/input-base.type';
import {CheckboxComponentType} from './jb-checkbox.type';

export interface ICardCheckboxProps {
	value: string[];
	error?: React.ReactNode;
	onChange: (value: string[]) => void;
	options?: IJbCheckboxOption[];
	span?: number | object;
	type: CheckboxComponentType;
	label?: string;
	isRequired?: boolean;
	schemaDisabled?: boolean;
}

export interface IStandardCheckboxProps {
	value: string[];
	error?: React.ReactNode;
	onChange: (value: string[]) => void;
	label?: string;
	iconLabel?: ReactElement;
	description?: string;
	direction?: FlexDirection;
	spacing?: Size;
	span?: number | object;
	options?: IJbCheckboxOption[];
	radius?: Size;
	size?: Size;
	type: CheckboxComponentType;
	isFilterInput?: boolean;
	isRequired: boolean;
	schemaDisabled?: boolean;
	schemaName?: string;
}
