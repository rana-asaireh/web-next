import {ITranslations} from '@bloovo/web-core/ui';

export interface ISalaryScaleItem {
	name: string;
	order: number;
	units: ISalaryScaleUnit[];
	_id: string;
}
export interface ISalaryScaleUnit {
	name: string;
	parent: string;
	translations: ITranslations;
	_id: string;
}
export interface ISalaryScaleResponse {
	salaryScaleData: ISalaryScaleItem[];
}
export interface ISalaryScaleData {
	[key: string]: string;
}
