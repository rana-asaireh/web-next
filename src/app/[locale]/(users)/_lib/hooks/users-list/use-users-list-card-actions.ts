import {SETTINGS_USERS_PERMISSIONS} from '@settings/_lib/permissions/settings.users.permissions';
import {
	IUser,
	IUserActionsHookResult
} from '@settings/_lib/models/settings.users.interface';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {TranslationValues, useTranslations} from 'next-intl';
import {useDisclosure} from '@mantine/hooks';
import {USERS_SETTINGS_LINKS} from '@/app/[locale]/settings/_lib/constants/api';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {revalidateByBaseApiKeys} from '@/app/[locale]/(core-adapter)/_lib/utils/swr';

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

	const handleClickDeleteOrRestore = async ({
		actionType
	}: {
		actionType: string;
	}) => {
		const restore = actionType === 'restore';
		const url = USERS_SETTINGS_LINKS.DELETE_RESTORE_USER({
			id: user?._id,
			restore
		});
		await kbFetch(url, {method: 'DELETE'});
		const message = restore
			? t('user_restored_successfully', {name: user.full_name})
			: t('user_deleted_successfully', {name: user.full_name});

		showSuccessToast({
			message
		});

		await revalidateByBaseApiKeys({
			keysToRevalidate: [USERS_SETTINGS_LINKS.GET_USERS_LIST]
		});
	};

	const handleUserListAction = async ({actionType}: {actionType: string}) => {
		if (actionType === 'edit') {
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
		closeEditModal,
		handleClickDeleteOrRestore
	};
};
