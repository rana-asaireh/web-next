import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

export const DICTIONARY_PERMISSIONS = {
	isViewDictionaryListPage: (): IKbProtectedItem => {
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
	isViewDictionaryCreatePage: (): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.SUPER_ADMIN,
				USER_PERMISSIONS.DICTIONARY_CREATE
			],
			isVisible: true,
			requiredRoles: [],
			allowedUserTypes: []
		};
	},
	isViewDictionaryUpdatePage: (): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.SUPER_ADMIN,
				USER_PERMISSIONS.DICTIONARY_UPDATE
			],
			isVisible: true,
			requiredRoles: [],
			allowedUserTypes: []
		};
	},
	isViewDictionaryDeletePage: (): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.SUPER_ADMIN,
				USER_PERMISSIONS.DICTIONARY_DELETE
			],
			isVisible: true,
			requiredRoles: [],
			allowedUserTypes: []
		};
	},
	isViewDictionarySyncPage: (): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.SUPER_ADMIN,
				USER_PERMISSIONS.DICTIONARY_SYNC
			],
			isVisible: true,
			requiredRoles: [],
			allowedUserTypes: []
		};
	}
};
