import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';

export const ALERT_TEMPLATES_PERMISSIONS = {
	canViewAlertTemplates: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.EMAIL_TEMPLATES_LIST]
		};
	},
	canUpdateAlertTemplates: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.EMAIL_TEMPLATES_UPDATE]
		};
	},
	canResetAlertTemplates: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.EMAIL_TEMPLATES_RESET]
		};
	}
};
