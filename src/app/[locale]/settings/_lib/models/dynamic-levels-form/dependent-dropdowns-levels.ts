import {IKbListCardItem, ITranslations} from '@bloovo/web-core/ui';

export interface IDependentDropdownsItem {
	_id: string;
	name: string;
	order: number;
	units: IDependentDropdownsUnit[];
}
export interface ISalaryScaleLevel {
	_id: string;
	name: string;
	order: number;
	deleted: boolean;
	units: IDependentDropdownsUnit[];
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
export interface IDependentDropdownsUnit extends ISalaryScaleUnitBase {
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
