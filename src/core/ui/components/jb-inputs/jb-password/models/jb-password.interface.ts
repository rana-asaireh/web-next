import {IInputBase} from '@core/ui/components/models/input-base.interface';
import {FloatingPosition} from '@mantine/core';

export interface IJbPasswordInput extends IInputBase<string> {
	value?: string;
	passwordAcceptanceList?: IJbPasswordAcceptanceListItem[];
	passwordAcceptanceListPopoverPosition?: FloatingPosition;
	visibilityToggleButtonProps?: {[key: string]: string};
}

export interface IJbPasswordAcceptanceListItem {
	regex: RegExp;
	label: string;
}

export interface IGetPasswordStrengthParams {
	password: string;
	passwordAcceptanceList: IJbPasswordAcceptanceListItem[];
}

export interface IGetPasswordStrengthColorParams {
	strength: number;
}
