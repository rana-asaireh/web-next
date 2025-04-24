import {Resize} from './jb-text-area.type';
import {ChangeEventHandler} from 'react';
import {IInputBase} from '@core/ui/components/models/input-base.interface';

export interface IJbTextAreaInput extends IInputBase<string> {
	value?: string;
	resize?: Resize;
	minRows?: number;
	maxRows?: number;
	maxCharacter?: number;
	autosize?: boolean;
	showCounter?: boolean;
	onChange?: ChangeEventHandler<HTMLTextAreaElement>;
}
