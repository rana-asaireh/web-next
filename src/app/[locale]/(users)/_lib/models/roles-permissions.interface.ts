import {Dispatch, SetStateAction} from 'react';
import {IUserLoginData} from './user-data.interface';
import {IKbCheckbox} from '@bloovo/web-core/inputs';
import {ITranslation} from '@bloovo/web-core/models';

export interface IUserRolesPermissions {
	_id: string;
	roles: IEmployeeRole[];
	permissions: IEmployeePermission[];
}
export interface IEmployeeRolePermission {
	_id: string;
	key: string;
	translations: ITranslation;
	shouldSelect: string[];
	shouldUnselect: string[];
}
export interface IEmployeeRole extends IEmployeeRolePermission {
	permissions: IEmployeePermission[];
}
export interface IEmployeePermission extends IEmployeeRolePermission {
	type: string;
}
export interface IEmployeePayload {
	firstName: string;
	lastName: string;
	email: string;
	mobileNumber: string;
	roles: string[];
	permissions: string[];
	dashboard?: string[];
	jobs?: string[];
	'company-profile'?: string[];
	'candidate-search'?: string[];
	applications?: string[];
	settings?: string[];
}
export interface IPermissions {
	name: string;
	permissions: IEmployeeRolePermission[];
	translations: ITranslation;
}
export interface IUseEmployeePermissions {
	isLoading: boolean;
	updatedPermissionsData:
		| {
				optionsSchema: IKbCheckbox;
		  }[]
		| undefined;
	isSelectAllDisabled: boolean;
	hasSelectAllValue: boolean;
	setLatestActiveField: Dispatch<SetStateAction<string>>;
}
export interface IGetPermissionChecked {
	latestActiveField: string;
	isRoleBased: boolean;
	hasSelectAll: boolean;
	isChecked: boolean;
}
export interface IUseLoggedInUserPermissionsReturn {
	isLoading: boolean;
	permissions: string[] | null;
	currentLoggedUser?: IUserLoginData | undefined;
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
	hasRole: ({requiredRoles}: {requiredRoles: string[]}) => boolean;
}
