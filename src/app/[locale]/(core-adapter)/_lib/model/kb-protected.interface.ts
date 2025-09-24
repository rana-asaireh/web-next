export interface IKbProtectedItem {
	requiredPermissions?: string[];
	requiredRoles?: string[];
	allowedUserTypes?: string[];
	isVisible?: boolean;
}
