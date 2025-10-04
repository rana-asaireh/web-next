import {IKbListCardItem} from '@bloovo/web-core/ui';
import {Role} from './user-data.interface';
import {IPaginationResponse} from '@core-adapter/_lib/model/general';
import {FieldValues} from 'react-hook-form';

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
	createUserGroup: (data: FieldValues) => Promise<void>;
	updateUserGroup: (data: FieldValues, userGroupId: string) => Promise<void>;
	handleDeleteOrRestore: (params: {
		actionType: string;
		item: IKbListCardItem;
	}) => Promise<void>;
	isSubmittingUserGroup: boolean;
}

/**
 * Main User Group interface
 */
export interface IUserGroup {
	_id: string;
	name: string;
	role?: Role;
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
export interface IUserGroupList extends IPaginationResponse {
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

export interface IUserGroupsListReturn {
	userGroups?: IUserGroupList;
	modalState: IUserGroupModalState;
	isLoadingUserGroups?: boolean;
	openCreateModal: () => void;
	openEditModal: ({item}: {item: IKbListCardItem}) => void;
	closeModal: () => void;
}
