import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {isSiteEmployer} from '@users/_lib/utils/user-type';

export const SETTINGS_STAGE_BUILDER_PERMISSIONS = {
	canViewStagesBuilderSettingsPage: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
		requiredPermissions: [
			USER_PERMISSIONS.STAGE_BUILDER_LIST,
			USER_PERMISSIONS.STAGE_BUILDER_CREATE,
			USER_PERMISSIONS.STAGE_BUILDER_UPDATE,
			USER_PERMISSIONS.STAGE_BUILDER_DELETE
		],
		isVisible: isSiteEmployer({user})
	}),
	canCreateStagesBuilder: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.STAGE_BUILDER_CREATE],
		isVisible: isSiteEmployer({user})
	}),
	canUpdateStageBuilder: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.STAGE_BUILDER_UPDATE],
		isVisible: isSiteEmployer({user})
	}),
	canDeleteStagesBuilder: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.STAGE_BUILDER_DELETE],
		isVisible: isSiteEmployer({user})
	})
};
