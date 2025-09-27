import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

export const VISA_MANAGEMENT_PERMISSIONS = {
	isViewVisaManagementList: (): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.SUPER_ADMIN,
				USER_PERMISSIONS.VISA_MANAGEMENT_LIST
			],
			isVisible: true,
			requiredRoles: [],
			allowedUserTypes: []
		};
	},
	isViewVisaManagementCreate: (): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.SUPER_ADMIN,
				USER_PERMISSIONS.VISA_MANAGEMENT_CREATE
			],
			isVisible: true,
			requiredRoles: [],
			allowedUserTypes: []
		};
	},
	isViewVisaManagementDelete: (): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.SUPER_ADMIN,
				USER_PERMISSIONS.VISA_MANAGEMENT_DELETE
			],
			isVisible: true,
			requiredRoles: [],
			allowedUserTypes: []
		};
	},
	isViewVisaManagementUpdate: (): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.SUPER_ADMIN,
				USER_PERMISSIONS.VISA_MANAGEMENT_UPDATE
			],
			isVisible: true,
			requiredRoles: [],
			allowedUserTypes: []
		};
	}
};
