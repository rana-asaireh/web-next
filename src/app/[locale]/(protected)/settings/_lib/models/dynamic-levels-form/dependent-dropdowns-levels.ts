import {IKbListCardItem, ITranslations} from '@bloovo/web-core/ui';

export interface IDependentDropdownsItem {
	_id: string;
	name: string;
	order: number;
	units: IDependentDropdownsUnit[];
}

export interface IDependentDropdownsUnitBase extends IKbListCardItem {
	_id: string;
	name: string;
	parent?: string;
	translations: ITranslations;
	deleted: boolean;
	created_at: string;
	created_by?: ICreatedBy;
	approvers?: IApprover[];
}
export interface IDependentDropdownsUnit extends IDependentDropdownsUnitBase {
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

export type onLevelChangeType = ({inputName, level}: {inputName: string; level?: IDependentDropdownsItem}) => void;
