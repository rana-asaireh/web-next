import {ITranslateFunction} from '@core/models/translation.interface';

export interface INotificationFunctionParams {
	title?: string;
	t?: ITranslateFunction;
	message: string;
}
