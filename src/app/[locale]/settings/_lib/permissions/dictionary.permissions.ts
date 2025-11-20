import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

export const DICTIONARY_PERMISSIONS = {
	canViewDictionaryListPage: (): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.SUPER_ADMIN,
				USER_PERMISSIONS.DICTIONARY_LIST
			]
		};
	},
	canViewDictionaryCreateModal: (): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.SUPER_ADMIN,
				USER_PERMISSIONS.DICTIONARY_CREATE
			]
		};
	},
	canViewDictionaryUpdateModal: (): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.SUPER_ADMIN,
				USER_PERMISSIONS.DICTIONARY_UPDATE
			]
		};
	},
	canViewDictionaryDeleteModal: (): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.SUPER_ADMIN,
				USER_PERMISSIONS.DICTIONARY_DELETE
			]
		};
	},
	canSyncDictionary: (): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.SUPER_ADMIN,
				USER_PERMISSIONS.DICTIONARY_SYNC
			]
		};
	}
};
