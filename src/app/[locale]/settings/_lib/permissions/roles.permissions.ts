import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

export const ROLES_PERMISSIONS = {
	isViewUserRolesListPage: (): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.SUPER_ADMIN,
				USER_PERMISSIONS.DICTIONARY_LIST
			],
			isVisible: true,
			requiredRoles: [],
			allowedUserTypes: []
		};
	},
	isViewUserRolesCreatePage: (): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.SUPER_ADMIN,
				USER_PERMISSIONS.ROLES_CREATE
			],
			isVisible: true,
			requiredRoles: [],
			allowedUserTypes: []
		};
	},
	isViewUserRolesUpdateActionButton: (): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.SUPER_ADMIN,
				USER_PERMISSIONS.ROLES_UPDATE
			],
			isVisible: true,
			requiredRoles: [],
			allowedUserTypes: []
		};
	},
	isViewUserRolesDeleteActionButton: (): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.SUPER_ADMIN,
				USER_PERMISSIONS.ROLES_DELETE
			],
			isVisible: true,
			requiredRoles: [],
			allowedUserTypes: []
		};
	},
	isViewUserRolesRestoreActionButton: (): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.SUPER_ADMIN,
				USER_PERMISSIONS.ROLES_CREATE
			],
			isVisible: true,
			requiredRoles: [],
			allowedUserTypes: []
		};
	}
};
