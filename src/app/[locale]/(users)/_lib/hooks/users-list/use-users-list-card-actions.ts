import {SETTINGS_USERS_PERMISSIONS} from '@settings/_lib/permissions/settings.users.permissions';
import {IUserActionsHookResult} from '@users/_lib/models/users-list.interface';
import {TranslationValues, useTranslations} from 'next-intl';
import {useDisclosure} from '@mantine/hooks';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {USERS_APIS} from '@users/_lib/constants/apis';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';

export const useUsersListCardActions = ({
	user
}: {
	user: IAdminUserData;
}): IUserActionsHookResult => {
	const t = useTranslations('users_list');

	const [isEditModalOpen, {open: openEditModal, close: closeEditModal}] =
		useDisclosure(false);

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

	const handleClickDeleteOrRestore = async ({
		actionType
	}: {
		actionType: string;
	}) => {
		const restore = actionType === 'restore';
		const url = USERS_APIS.DELETE_RESTORE_USER({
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
			keysToRevalidate: [USERS_APIS.GET_USERS_LIST]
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
		handleUserListAction,
		getModalTranslations,
		isEditModalOpen,
		closeEditModal,
		handleClickDeleteOrRestore
	};
};
