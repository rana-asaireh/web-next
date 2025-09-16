import {IElasticResponse} from '@bloovo/web-core/ui';

interface ITranslation {
	name: string;
}

export interface IUserRolesItemGetModel {
	_id: string;
	is_super: boolean;
	fixed: boolean;
	name: string;
	icon: string;
	deleted: boolean;
	translations: {
		AR: ITranslation;
		EN: ITranslation;
	};
}

export interface IUserRolesList extends IElasticResponse {
	docs: IUserRolesItemGetModel[];
	totalPages?: number;
	totalDocs?: number;
}

export interface IUserRolesHeaderProps {
	onClickAddButton: () => void;
}
