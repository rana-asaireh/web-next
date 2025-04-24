import {IInputBase} from '../../../models/input-base.interface';

export interface IJbPhoneInput extends IInputBase<string> {
	defaultCountry?: string;
}
