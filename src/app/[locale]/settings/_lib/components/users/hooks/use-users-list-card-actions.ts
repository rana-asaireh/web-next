import {ISettingsUserActionsHookResult} from '@settings/_lib/models/settings.users.interface';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {SETTINGS_USERS_PERMISSIONS} from '../../../permissions/settings.users.permissions';
import {ISettingsUser} from '../../../models/settings.users.interface';
import {TranslationValues, useTranslations} from 'next-intl';

export const useSettingsUsersListCardActions = ({
	user
}: {
	user: ISettingsUser;
}): ISettingsUserActionsHookResult => {
	const t = useTranslations('settings_users_list');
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

	const getModalTranslations = (key: string, values?: TranslationValues) => {
		const overrides: Record<string, () => string> = {
			delete_content: () =>
				t('delete_content', {fullName: user.full_name}),
			restore_content: () =>
				t('restore_content', {fullName: user.full_name})
		};

		return (
			overrides[key]?.() ??
			t(key as never, values as {[key: string]: string})
		);
	};

	return {
		requiredPermissions,
		hasPermission,
		isAllowedUserTypeToPerformAction,
		handleUserListAction,
		getModalTranslations
	};
};
