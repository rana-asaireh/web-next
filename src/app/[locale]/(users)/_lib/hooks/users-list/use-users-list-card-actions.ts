import {SETTINGS_USERS_PERMISSIONS} from '@settings/_lib/permissions/settings.users.permissions';
import {IUser} from '@users/_lib/models/user-data.interface';
import {IUserActionsHookResult} from '@users/_lib/models/users-list.interface';

export const useUsersListCardActions = ({
	user: _user
}: {
	user: IUser;
}): IUserActionsHookResult => {
	const requiredPermissions = {
		add:
			SETTINGS_USERS_PERMISSIONS.canCreateAdminUser()
				.requiredPermissions ?? [],
		edit:
			SETTINGS_USERS_PERMISSIONS.canUpdateAdminUser()
				.requiredPermissions ?? [],
		deleteRestore:
			SETTINGS_USERS_PERMISSIONS.canDeleteAdminUser()
				.requiredPermissions ?? []
	};

	const handleUserListAction = async ({
		actionType: _actionType
	}: {
		actionType: string;
	}) => {
		// TODO: Implement the action
	};

	return {
		requiredPermissions,
		handleUserListAction
	};
};
