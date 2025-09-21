import {Errors} from '@bloovo/web-core/models';
import {IElasticResponse} from '@bloovo/web-core/ui';
import {IPermission} from './permissions.interface';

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
	permissions: string[] | IPermission[];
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

export interface IUserRole {
	_id: string;
	name: string;
	fixed: boolean;
	icon: string;
	deleted_at: string | null;
	is_super: boolean;
	deleted: boolean;
	translations: {
		AR: ITranslation;
		EN: ITranslation;
	};
}

export interface IUserRolesCardProps {
	role: IUserRolesItemGetModel;
	onClickDelete: (role: IUserRolesItemGetModel) => void;
	onClickRestore: (role: IUserRolesItemGetModel) => void;
	onClickEdit: (role: IUserRolesItemGetModel) => void;
}

export interface IUserRolesCardTitleProps {
	name: string;
}

export interface IUserRolesCardActionsProps {
	role: IUserRolesItemGetModel;
	fixed: boolean;
	deleted: boolean;
	onClickEdit: (role: IUserRolesItemGetModel) => void;
	onClickDelete: (role: IUserRolesItemGetModel) => void;
	onClickRestore: (role: IUserRolesItemGetModel) => void;
}

export interface IUserRolesListProps {
	userRolesListData: IUserRolesList | undefined;
	onClickDelete: (role: IUserRolesItemGetModel) => void;
	onClickRestore: (role: IUserRolesItemGetModel) => void;
	onClickEdit: (role: IUserRolesItemGetModel) => void;
	isLoading: boolean;
}

export interface IUseUserRolesList {
	userRolesListData: IUserRolesList | undefined;
	isLoadingUserRolesList: boolean;
	userRolesListError: Errors | null;
}

export interface IUseUserRolesActions {
	onClickDelete: (role: IUserRolesItemGetModel) => void;
	onClickRestore: (role: IUserRolesItemGetModel) => void;
	onClickEdit: (role: IUserRolesItemGetModel) => void;
	roleToDelete: IUserRolesItemGetModel | null;
	roleToRestore: IUserRolesItemGetModel | null;
	isDeleteModalOpen: boolean;
	isRestoreModalOpen: boolean;
	onConfirmDelete: () => void;
	onConfirmRestore: () => void;
	onCloseDeleteModal: () => void;
	onCloseRestoreModal: () => void;
	onClickAddButton: () => void;
}
