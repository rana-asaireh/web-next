import {IKbProtectedItem} from '@/app/[locale]/(core-adapter)/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@/app/[locale]/(users)/_lib/constants/user-permissions.constant';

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
	isViewUserRolesUpdatePage: (): IKbProtectedItem => {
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
	isViewUserRolesDeletePage: (): IKbProtectedItem => {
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
	isViewUserRolesRestorePage: (): IKbProtectedItem => {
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
