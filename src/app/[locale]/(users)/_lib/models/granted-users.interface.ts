import {IElasticResponse} from '@bloovo/web-core/ui';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import {Errors} from '@bloovo/web-core/models';

export interface IUseGrantedUsers {
	grantedUsersListData: IGrantedUsersListResponse | undefined;
	isLoadingGrantedUsersList: boolean;
	grantedUsersListError: Errors | null;
}

export interface IGrantedUsersListResponse extends IElasticResponse {
	docs: IAdminUserData[];
}
