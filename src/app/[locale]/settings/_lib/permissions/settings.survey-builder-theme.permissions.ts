import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

export const SETTINGS_SURVEY_BUILDER_THEME_PERMISSIONS = {
	canViewSurveyBuilderThemeList: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.SURVEY_THEME_LIST]
		};
	}
};
