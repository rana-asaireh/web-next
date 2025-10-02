import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

export const VISA_MANAGEMENT_PERMISSIONS = {
	canViewVisaManagementList: (): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.SUPER_ADMIN,
				USER_PERMISSIONS.VISA_MANAGEMENT_LIST
			]
		};
	},
	canViewVisaManagementCreate: (): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.SUPER_ADMIN,
				USER_PERMISSIONS.VISA_MANAGEMENT_CREATE
			]
		};
	},
	canViewVisaManagementDelete: (): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.SUPER_ADMIN,
				USER_PERMISSIONS.VISA_MANAGEMENT_DELETE
			]
		};
	},
	canViewVisaManagementUpdate: (): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.SUPER_ADMIN,
				USER_PERMISSIONS.VISA_MANAGEMENT_UPDATE
			]
		};
	}
};
