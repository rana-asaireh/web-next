import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

export const SETTINGS_SURVEY_BUILDER_PERMISSIONS = {
	canViewSurveyBuilderList: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.SURVEY_LIST]
		};
	},
	canCreateSurveyBuilderList: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.SURVEY_CREATE]
		};
	},
	canUpdateSurveyBuilderList: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.SURVEY_UPDATE]
		};
	},
	canDeleteSurveyBuilderList: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.SURVEY_DELETE]
		};
	},
	canViewSurveyBuilderLayoutList: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.SURVEY_LAYOUTS_LIST]
		};
	},
	canCreateSurveyBuilderLayout: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.SURVEY_LAYOUTS_CREATE]
		};
	},
	canUpdateSurveyBuilderLayout: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.SURVEY_LAYOUTS_UPDATE]
		};
	},
	canDeleteSurveyBuilderLayout: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.SURVEY_LAYOUTS_DELETE]
		};
	},
	canViewSurveyBuilderThemeList: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.SURVEY_THEME_LIST]
		};
	}
};
