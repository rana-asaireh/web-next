import {USER_TYPE} from '@/app/[locale]/(users)/_lib/models/user.enum';
import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

export const VISA_MANAGEMENT_PERMISSIONS = {
	canViewVisaManagementSettingsDetails: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.VISA_MANAGEMENT_LIST],
			allowedUserTypes: [USER_TYPE.ADMIN]
		};
	},
	canViewVisaManagementCreate: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.VISA_MANAGEMENT_CREATE]
		};
	},
	canViewVisaManagementDelete: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.VISA_MANAGEMENT_DELETE]
		};
	},
	canViewVisaManagementUpdate: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.VISA_MANAGEMENT_UPDATE]
		};
	}
};
