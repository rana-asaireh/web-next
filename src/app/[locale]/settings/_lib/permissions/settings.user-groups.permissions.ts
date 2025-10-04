import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {
	isEmployerSystem,
	isSiteMangerSystem
} from '@users/_lib/utils/user-type';
import {IUserGroup} from '@users/_lib/models/user-group.interface';
import {USER_TYPE} from '@users/_lib/models/user.enum';

export const USER_GROUPS_PERMISSIONS = {
	canViewUserGroupsSettingsPage: ({
		user
	}: {
		user: IUserFullData;
	}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};

		return {
			isVisible: hasPermissions({
				requiredPermissions: [USER_PERMISSIONS.USER_GROUP_LIST],
				userPermissions
			}),
			allowedUserTypes: [USER_TYPE.ADMIN],
			requiredPermissions: [USER_PERMISSIONS.USER_GROUP_LIST]
		};
	},
	canCreateUserGroup: ({user}: {user: IUserFullData}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};

		return {
			isVisible: hasPermissions({
				requiredPermissions: [USER_PERMISSIONS.USER_GROUP_CREATE],
				userPermissions
			})
		};
	},
	canEditUserGroup: ({user}: {user: IUserFullData}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};

		return {
			isVisible:
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.USER_GROUP_UPDATE],
					userPermissions
				}) &&
				!isEmployerSystem({user}) &&
				!isSiteMangerSystem({user}),
			requiredPermissions: [USER_PERMISSIONS.USER_GROUP_UPDATE]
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
					requiredPermissions: [USER_PERMISSIONS.USER_GROUP_DELETE],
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
					requiredPermissions: [USER_PERMISSIONS.USER_GROUP_DELETE],
					userPermissions
				})
		};
	}
};
