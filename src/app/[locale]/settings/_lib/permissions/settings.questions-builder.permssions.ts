import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

export const QUESTIONS_BUILDER_PERMISSIONS = {
	canViewQuestionsBuilderPage: ({
		user
	}: {
		user: IUserFullData;
	}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};

		return {
			isVisible: hasPermissions({
				requiredPermissions: [USER_PERMISSIONS.QUESTIONNAIRE_LIST],
				userPermissions
			})
		};
	},
	canCreateQuestionsBuilder: ({
		user
	}: {
		user: IUserFullData;
	}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};

		return {
			isVisible: hasPermissions({
				requiredPermissions: [USER_PERMISSIONS.QUESTIONNAIRE_CREATE],
				userPermissions
			}),
			requiredPermissions: [USER_PERMISSIONS.QUESTIONNAIRE_CREATE]
		};
	},
	canUpdateQuestionsBuilder: ({
		user
	}: {
		user: IUserFullData;
	}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};

		return {
			isVisible: hasPermissions({
				requiredPermissions: [USER_PERMISSIONS.QUESTIONNAIRE_UPDATE],
				userPermissions
			}),
			requiredPermissions: [USER_PERMISSIONS.QUESTIONNAIRE_UPDATE]
		};
	},
	canDeleteQuestionsBuilder: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.QUESTIONNAIRE_DELETE]
		};
	}
};
