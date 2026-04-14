import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';

export const QUESTIONS_BUILDER_PERMISSIONS = {
	canViewQuestionsBuilderPage: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.QUESTIONNAIRE_LIST]
		};
	},
	canCreateQuestionsBuilder: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.QUESTIONNAIRE_CREATE]
		};
	},
	canUpdateQuestionsBuilder: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.QUESTIONNAIRE_UPDATE]
		};
	},
	canDeleteQuestionsBuilder: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.QUESTIONNAIRE_DELETE]
		};
	}
};
