import {IKbListCardItem, ITranslations} from '@bloovo/web-core/ui';

export interface ISalaryScaleItem {
	_id: string;
	name: string;
	order: number;
	units: ISalaryScaleUnit[];
}
export interface ISalaryScaleLevel {
	_id: string;
	name: string;
	order: number;
	deleted: boolean;
	units: ISalaryScaleUnit[];
}
export interface ISalaryScaleUnitBase extends IKbListCardItem {
	_id: string;
	name: string;
	parent?: string;
	translations: ITranslations;
	deleted: boolean;
	created_at: string;
	created_by?: ICreatedBy;
	approvers?: IApprover[];
}
export interface ISalaryScaleUnit extends ISalaryScaleUnitBase {
	level?: string;
}
export interface IApprover {
	_id: string;
	full_name?: string;
	name?: string;
}
export interface ICreatedBy {
	_id: string;
	name: string;
}
