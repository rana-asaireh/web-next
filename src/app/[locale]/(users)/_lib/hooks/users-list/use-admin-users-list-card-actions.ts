import {SETTINGS_USERS_PERMISSIONS} from '@settings/_lib/permissions/settings.users.permissions';
import {IUserActionsHookResult} from '@/app/[locale]/(users)/_lib/models/admin-users-list.interface';
import {useTranslations} from 'next-intl';
import {useDisclosure} from '@mantine/hooks';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';

export const useAdminUsersListCardActions = ({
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
		const actions = {
			restore: {
				restore: true,
				messageKey: 'user_restored_successfully' as const
			},
			delete: {
				restore: false,
				messageKey: 'user_deleted_successfully' as const
			}
		};

		const action = actions[actionType as keyof typeof actions];
		const url = ADMIN_USERS_APIS.DELETE_RESTORE_USER({
			id: user?._id,
			restore: action.restore
		});

		await kbFetch(url, {method: 'DELETE'});

		showSuccessToast({
			message: t(action.messageKey, {name: user.full_name})
		});

		await revalidateByBaseApiKeys({
			keysToRevalidate: [ADMIN_USERS_APIS.GET_USERS_LIST]
		});
	};

	const handleUserListAction = async ({actionType}: {actionType: string}) => {
		if (actionType === 'edit') {
			openEditModal();

			return;
		}
	};

	return {
		requiredPermissions,
		handleUserListAction,
		isEditModalOpen,
		closeEditModal,
		handleClickDeleteOrRestore
	};
};
