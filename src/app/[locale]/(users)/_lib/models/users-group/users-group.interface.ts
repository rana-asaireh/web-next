import {IElasticResponse, IKbListCardItem} from '@bloovo/web-core/ui';
import {FieldValues} from 'react-hook-form';
import {ActionsType} from './users-group.types';
import {IRole} from '../user-data.interface';

/**
 * Interface for useUserGroupForm hook return value
 */
export interface IUseUseGroupFormReturn {
	isLoading: boolean;
	onSubmit: (data: FieldValues) => Promise<void>;
}

/**
 * Interface for useUserGroupActions hook return value
 */
export interface IUseUserGroupActionsReturn {
	isSubmittingUserGroup: boolean;
	onSubmit: ({
		formValue,
		actionType
	}: {
		formValue: FieldValues;
		actionType: ActionsType;
	}) => Promise<void>;
}

/**
 * Main User Group interface
 */
export interface IUserGroup extends IKbListCardItem {
	_id: string;
	name: string;
	role?: IRole;
	admins?: IUserGroupAdmin[];
	created_at?: Date;
	deleted: boolean;
}

/**
 * Admin member of a user group
 */
export interface IUserGroupAdmin {
	_id: string;
	full_name: string;
	email: string;
	profile_picture?: string;
}

/**
 * Paginated response for user groups list
 */
export interface IUserGroupList extends IElasticResponse {
	docs: IUserGroup[];
}

/**
 * User group modal state
 */
export interface IUserGroupModalState {
	isOpen: boolean;
	userGroup?: IUserGroup;
}

/**
 * Props for UserGroupModal component
 */
export interface IUserGroupModalProps {
	modalState: IUserGroupModalState;
	queryString?: string;
	onClose: () => void;
}

/**
 * Props for UserGroupItem component
 */
export interface IUserGroupItemProps {
	userGroup: IUserGroup;
	queryString?: string;
	onEditClick: ({item}: {item: IKbListCardItem}) => void;
}

export interface IUsersGroupListReturn {
	usersGroupList?: IUserGroupList;
	modalState: IUserGroupModalState;
	isLoadingUsersGroup?: boolean;
	openCreateModal: () => void;
	openEditModal: ({item}: {item: IUserGroup}) => void;
	closeModal: () => void;
}
