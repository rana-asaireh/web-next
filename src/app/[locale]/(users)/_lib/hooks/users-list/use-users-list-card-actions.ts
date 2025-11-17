import {SETTINGS_USERS_PERMISSIONS} from '@settings/_lib/permissions/settings.users.permissions';
import {
	IUser,
	IUserActionsHookResult
} from '@/app/[locale]/(users)/_lib/models/users-list.interface';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';

export const useUsersListCardActions = ({
	user: _user
}: {
	user: IUser;
}): IUserActionsHookResult => {
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();

	const requiredPermissions = {
		add:
			(SETTINGS_USERS_PERMISSIONS.canCreateAdminUser()
				.requiredPermissions as string[]) ?? [],
		edit:
			(SETTINGS_USERS_PERMISSIONS.canUpdateAdminUser()
				.requiredPermissions as string[]) ?? [],
		deleteRestore:
			(SETTINGS_USERS_PERMISSIONS.canDeleteAdminUser()
				.requiredPermissions as string[]) ?? []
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
		hasPermission,
		isAllowedUserTypeToPerformAction,
		handleUserListAction
	};
};
