import {SETTINGS_USERS_PERMISSIONS} from '@settings/_lib/permissions/settings.users.permissions';
import {
	IUser,
	IUserActionsHookResult
} from '@settings/_lib/models/settings.users.interface';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {TranslationValues, useTranslations} from 'next-intl';
import {useDisclosure} from '@mantine/hooks';

export const useUsersListCardActions = ({
	user
}: {
	user: IUser;
}): IUserActionsHookResult => {
	const t = useTranslations('settings_users_list');
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();
	const [isEditModalOpen, {open: openEditModal, close: closeEditModal}] =
		useDisclosure(false);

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
		if (_actionType === 'edit') {
			openEditModal();

			return;
		}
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
		getModalTranslations,
		isEditModalOpen,
		closeEditModal
	};
};
