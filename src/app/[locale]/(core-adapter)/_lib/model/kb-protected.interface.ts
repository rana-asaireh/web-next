import {UserType} from '@users/_lib/models/user.type';

export interface IKbProtectedItem {
	requiredPermissions?: string[];
	requiredRoles?: string[];
	allowedUserTypes?: UserType[];
	isVisible?: boolean;
}
