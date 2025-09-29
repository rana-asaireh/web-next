import {IKbListCardItem, IKbModalSchema} from '@bloovo/web-core/ui';
import {Role} from './user-data.interface';
import {IPaginationResponse} from '@core-adapter/_lib/model/general';
import {FieldValues} from 'react-hook-form';

/**
 * User Group Item for dropdown selections
 */
export interface IUserGroupItem {
	_id: string;
	label: string;
	option: string;
	role: string;
}
/**
 * Interface for useUserGroupForm hook return value
 */
export interface IUseUseGroupFormReturn {
	modalSchema: IKbModalSchema;
	isLoading: boolean;
	onSubmit: (data: FieldValues) => Promise<void>;
}

/**
 * Interface for useUserGroupItemActions hook return value
 */
export interface IUseUserGroupItemReturn {
	handleDeleteOrRestore: (params: {
		actionType: string;
		item: IKbListCardItem;
	}) => Promise<void>;
}

/**
 * Main User Group interface
 */
export interface IUserGroup {
	_id: string;
	name: string;
	email: string;
	phone_number: string;
	profile_picture?: string;
	role?: Role;
	users?: IUserGroupItem[];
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
