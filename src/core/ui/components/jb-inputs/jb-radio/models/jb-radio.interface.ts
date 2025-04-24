import {
	IInputBase,
	IJbOption
} from '@core/ui/components/models/input-base.interface';
import {FlexDirection, Size} from '@core/ui/components/models/input-base.type';
import {RadioType} from './jb-radio.type';

export interface IJbRadio extends IInputBase<string> {
	value?: string;
	options?: IJbOption[];
	direction?: FlexDirection;
	spacing?: Size;
	type?: RadioType;
}
