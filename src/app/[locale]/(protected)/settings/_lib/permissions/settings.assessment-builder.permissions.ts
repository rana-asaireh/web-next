import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

export const SETTINGS_ASSESSMENT_BUILDER_PERMISSIONS = {
	canViewAssessmentBuilderList: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.ASSESSMENTS_LIST]
		};
	},
	canCreateAssessmentBuilder: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.ASSESSMENTS_CREATE]
		};
	},
	canUpdateAssessmentBuilder: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.ASSESSMENTS_UPDATE]
		};
	},
	canDeleteAssessmentBuilder: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.ASSESSMENTS_DELETE]
		};
	}
};
