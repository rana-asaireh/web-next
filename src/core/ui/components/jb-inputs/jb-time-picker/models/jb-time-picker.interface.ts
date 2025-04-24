import {IInputBase} from '@core/ui/components/models/input-base.interface';

export interface IJbTimePickerInput
	extends IInputBase<string | number | string[]> {
	withSeconds?: boolean;
	maxTime?: string;
	minTime?: string;
}
