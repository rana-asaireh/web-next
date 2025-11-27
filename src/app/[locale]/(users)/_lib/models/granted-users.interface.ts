import {IElasticResponse} from '@bloovo/web-core/ui';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import {Errors} from '@bloovo/web-core/models';
import {FieldValues, UseFormReturn} from 'react-hook-form';
import {IRole} from '@users/_lib/models/user-data.interface';
import {InputSchema} from '@bloovo/web-core/ui';

export interface IUseGrantedUsers {
	grantedUsersListData: IGrantedUsersListResponse | undefined;
	isLoadingGrantedUsersList: boolean;
	grantedUsersListError: Errors | null;
}

export interface IGrantedUsersListResponse extends IElasticResponse {
	docs: IAdminUserData[];
}

export interface IUserDelegationPayload {
	roles: string[];
	delegation_from: string;
	delegation_to?: string;
	not_specified: boolean;
}

export interface IGrantedUsersBadgesListProps {
	title: string;
	data?: IRole[];
	modalTitle?: string;
	noDataAvailableMessage?: string;
	isClickable?: boolean;
}

export interface IGrantedUsersEditFormProps {
	methods: UseFormReturn<FieldValues>;
	grantedUsersInitialEditSchema: InputSchema[];
	delegationFromDate?: Date;
}

export interface IUseEditGrantedUsersReturn {
	isEditGrantedUsersModalOpened: boolean;
	openEditGrantedUsersModal: () => void;
	closeEditGrantedUsersModal: () => void;
	methods: UseFormReturn<FieldValues>;
	onSubmit: (data: FieldValues) => Promise<void>;
	isLoading: boolean;
	grantedUsersInitialEditSchema: InputSchema[];
	delegationFromDate?: Date;
	delegationToDate?: Date;
}

export interface IUseGrantedUsersDynamicSchemaReturn {
	grantedUsersFinalEditSchema: InputSchema[];
	notSpecified: boolean;
	delegationFrom?: Date;
	delegationTo?: Date;
}

export interface IUseGrantedUsersDynamicSchemaProps {
	methods: UseFormReturn<FieldValues>;
	grantedUsersInitialEditSchema: InputSchema[];
	delegationFromDate?: Date;
}
