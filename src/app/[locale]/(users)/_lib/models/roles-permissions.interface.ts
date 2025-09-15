import {IUserFullData} from './user-data.interface';

export interface IUseLoggedInUserPermissionsReturn {
	isLoading: boolean;
	permissions: string[] | null;
	currentLoggedUser?: IUserFullData | undefined;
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
