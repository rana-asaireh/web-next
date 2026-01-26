import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

export const SETTINGS_EVALUATION_FORM_PERMISSIONS = {
	canViewEvaluationFormLayoutBuilderPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.EVALUATION_FORM_LAYOUTS_LIST]
	}),
	canCreateEvaluationFormLayout: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.EVALUATION_FORM_LAYOUTS_CREATE]
	}),
	canUpdateEvaluationFormLayout: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.EVALUATION_FORM_LAYOUTS_UPDATE]
	}),
	canDeleteEvaluationFormLayout: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.EVALUATION_FORM_LAYOUTS_DELETE]
	}),
	canViewEvaluationFormThemeList: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.EVALUATION_FORM_THEME_LIST]
		};
	},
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
