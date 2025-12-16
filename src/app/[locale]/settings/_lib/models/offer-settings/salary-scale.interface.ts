import {ITranslations} from '@bloovo/web-core/ui';

export interface ISalaryScaleItem {
	_id: string;
	name: string;
	order: number;
	units: ISalaryScaleUnit[];
}
export interface ISalaryScaleUnit {
	_id: string;
	name: string;
	parent: string;
	translations: ITranslations;
}

export interface ISalaryScaleData {
	[key: string]: string;
}
