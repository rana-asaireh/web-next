import {IInputBase} from '@core/ui/components/models/input-base.interface';
import {NumberClampBehavior} from './jb-number-input.type';

export interface IJbNumberInput extends IInputBase<number> {
	value?: number;
	min?: number;
	max?: number;
	step?: number;
	clampBehavior?: NumberClampBehavior;
	allowDecimal?: boolean;
	hideControls?: boolean;
	isContentCentered?: boolean;
}
