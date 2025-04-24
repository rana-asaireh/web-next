import {ITranslateFunction} from '@core/models/translation.interface';

export interface IJbVideo {
	url?: string;
	label: string;
	withRadius?: boolean;
	maxHeight?: string;
	t: ITranslateFunction;
}
