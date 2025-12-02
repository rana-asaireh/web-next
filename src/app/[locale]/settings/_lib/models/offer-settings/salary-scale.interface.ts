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
	level: {
		name: string;
		_id: string;
		units: string[];
	};
	levelLookupInfo: {
		label: string;
	}[];
}
export interface ISalaryScaleResponse {
	salaryScaleData: ISalaryScaleItem[];
}
