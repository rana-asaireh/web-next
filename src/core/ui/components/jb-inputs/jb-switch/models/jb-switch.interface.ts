import {IInputBase} from '@core/ui/components/models/input-base.interface';
import {DefaultMantineColor} from '@mantine/core';
import {SwitchLabelPosition} from './jb-switch.type';

export interface IJbSwitch extends IInputBase<boolean> {
	value?: boolean;
	checked?: boolean;
	color?: DefaultMantineColor;
	labelPosition?: SwitchLabelPosition;
	offLabel?: React.ReactNode;
	onLabel?: React.ReactNode;
	thumbIcon?: React.ReactNode;
}
