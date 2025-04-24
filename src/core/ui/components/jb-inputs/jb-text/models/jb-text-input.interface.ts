import {IInputBase} from '@core/ui/components/models/input-base.interface';

export interface IJbTextInput extends IInputBase<string> {
	value?: string;
	textLimit?: number;
	clearable?: boolean;
}
