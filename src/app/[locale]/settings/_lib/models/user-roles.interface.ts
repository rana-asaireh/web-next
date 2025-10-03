import {Errors} from '@bloovo/web-core/models';
import {IElasticResponse, TranslationFunction} from '@bloovo/web-core/ui';
import {ReactNode} from 'react';
import {ITranslation} from '@bloovo/web-core/models';

export interface IUserRolesItemGetModel {
	_id: string;
	is_super: boolean;
	fixed: boolean;
	name: string;
	icon: string;
	deleted: boolean;
	translations: ITranslation;
}

export interface IUserRolesList extends IElasticResponse {
	docs: IUserRolesItemGetModel[];
}

export interface IUserRolesHeaderProps {
	onClickAddButton: () => void;
}

export interface IUserRolesCardProps {
	role: IUserRolesItemGetModel;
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
}

export interface IUserRolesListProps {
	userRolesListData: IUserRolesList | undefined;
	onClickEdit: (role: IUserRolesItemGetModel) => void;
}

export interface IUseUserRolesList {
	userRolesListData: IUserRolesList | undefined;
	isLoadingUserRolesList: boolean;
	userRolesListError: Errors | null;
}

export interface IUseUserRolesActions {
	onClickEdit: (role: IUserRolesItemGetModel) => void;
	roleToDelete: IUserRolesItemGetModel | null;
	roleToRestore: IUserRolesItemGetModel | null;
	isDeleteModalOpen: boolean;
	isRestoreModalOpen: boolean;
	onConfirmDelete: () => void;
	onConfirmRestore: () => void;
	onCloseDeleteModal: () => void;
	onClickAddButton: () => void;
}

export interface IUserRolesCardModalFooterProps {
	onCloseModal?: () => void;
	onSubmitClick?: () => void;
	submitLabel?: ReactNode;
	loading?: boolean;
	isDanger?: boolean;
}

export interface IUserRoleActionsHookResult {
	t: TranslationFunction;
	requiredPermissions: {
		add: string[];
		edit: string[];
		deleteRestore: string[];
	};
	hasPermission: ({
		requiredPermissions
	}: {
		requiredPermissions: string[];
	}) => boolean;
	isAllowedUserTypeToPerformAction: ({
		userTypes
	}: {
		userTypes: string[];
	}) => boolean;
	handleRoleAction: ({actionType}: {actionType: string}) => Promise<void>;
}
