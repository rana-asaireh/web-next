import {ITranslations} from '@core/ui/components/models/translation.interface';

export interface IJbDropdownByApi {
	docs: IJbDropdownByApiItem[];
}

export interface IJbDropdownByApiItem {
	_id: string;
	name: string;
	translations?: Record<keyof ITranslations, {name: string}>;
}
