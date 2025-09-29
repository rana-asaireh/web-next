import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

export const ROLES_PERMISSIONS = {
	canViewUserRolesListPage: (): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.SUPER_ADMIN,
				USER_PERMISSIONS.DICTIONARY_LIST
			]
		};
	},
	canViewUserRolesCreatePage: (): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.SUPER_ADMIN,
				USER_PERMISSIONS.ROLES_CREATE
			]
		};
	},
	canViewUserRolesUpdateActionButton: (): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.SUPER_ADMIN,
				USER_PERMISSIONS.ROLES_UPDATE
			]
		};
	},
	canViewUserRolesDeleteActionButton: (): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.SUPER_ADMIN,
				USER_PERMISSIONS.ROLES_DELETE
			]
		};
	},
	canViewUserRolesRestoreActionButton: (): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.SUPER_ADMIN,
				USER_PERMISSIONS.ROLES_CREATE
			]
		};
	}
};
