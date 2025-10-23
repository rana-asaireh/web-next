import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IUserGroup} from '@/app/[locale]/(users)/_lib/models/users-group.interface';
import {USER_TYPE} from '@users/_lib/models/user.enum';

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
			allowedUserTypes: [USER_TYPE.ADMIN],
			requiredPermissions: [USER_PERMISSIONS.USERS_GROUP_LIST]
		};
	},
	canCreateUserGroup: ({user}: {user: IUserFullData}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};

		return {
			isVisible: hasPermissions({
				requiredPermissions: [USER_PERMISSIONS.USERS_GROUP_CREATE],
				userPermissions
			}),
			allowedUserTypes: [USER_TYPE.ADMIN]
		};
	},
	canEditUserGroup: ({user}: {user: IUserFullData}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};

		return {
			isVisible: hasPermissions({
				requiredPermissions: [USER_PERMISSIONS.USERS_GROUP_UPDATE],
				userPermissions
			}),
			allowedUserTypes: [USER_TYPE.ADMIN],
			requiredPermissions: [USER_PERMISSIONS.USERS_GROUP_UPDATE]
		};
	},
	canDeleteUserGroup: ({
		user,
		userGroup
	}: {
		user: IUserFullData;
		userGroup: IUserGroup;
	}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};

		return {
			isVisible:
				!userGroup?.deleted &&
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.USERS_GROUP_DELETE],
					userPermissions
				})
		};
	},
	canRestoreUserGroup: ({
		user,
		userGroup
	}: {
		user: IUserFullData;
		userGroup: IUserGroup;
	}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};

		return {
			isVisible:
				userGroup?.deleted &&
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.USERS_GROUP_DELETE],
					userPermissions
				})
		};
	}
};
