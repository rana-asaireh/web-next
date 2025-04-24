import {IInputBase} from '@core/ui/components/models/input-base.interface';
import {SegmentedControlItem} from '@mantine/core';

export interface IJbSegmentedControl extends IInputBase<string[]> {
	options: SegmentedControlItem[];
}
