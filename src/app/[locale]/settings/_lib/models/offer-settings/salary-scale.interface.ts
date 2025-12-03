import {ITranslations} from '@bloovo/web-core/ui';

export interface ISalaryScaleItem {
	_id: string;
	name: string;
	order: number;
	units: ISalaryScaleUnit[];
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
