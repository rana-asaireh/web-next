import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

export const SETTINGS_EVALUATION_FORM_PERMISSIONS = {
	canViewEvaluationFormList: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.EVALUATION_FORM_LIST]
		};
	},
	canCreateEvaluationFormList: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.EVALUATION_FORM_CREATE]
		};
	},
	canUpdateEvaluationFormList: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.EVALUATION_FORM_UPDATE]
		};
	},
	canDeleteEvaluationFormList: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.EVALUATION_FORM_DELETE]
		};
	}
};
