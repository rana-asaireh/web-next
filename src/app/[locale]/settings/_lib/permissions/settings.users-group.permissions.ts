import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {hasPermissions} from '@users/_lib/utils/user-permissions';

export const USERS_GROUP_PERMISSIONS = {
	canViewUsersGroupSettings: ({
		user
	}: {
		user: IUserFullData;
	}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};

		return {
			isVisible: hasPermissions({
				requiredPermissions: [USER_PERMISSIONS.USERS_GROUP_LIST],
				userPermissions
			}),
			requiredPermissions: [USER_PERMISSIONS.USERS_GROUP_LIST]
		};
	},
	canCreateUserGroup: ({user}: {user?: IUserFullData}): IKbProtectedItem => {
		const {permissions: userPermissions = []} = user || {};

		return {
			isVisible: hasPermissions({
				requiredPermissions: [USER_PERMISSIONS.USERS_GROUP_CREATE],
				userPermissions
			})
		};
	},
	canEditUserGroup: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.USERS_GROUP_UPDATE]
		};
	},
	canDeleteRestoreUserGroup: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.USERS_GROUP_DELETE]
		};
	}
};
