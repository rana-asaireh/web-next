import {SETTINGS_USERS_PERMISSIONS} from '@settings/_lib/permissions/settings.users.permissions';
import {IUserActionsHookResult} from '@users/_lib/models/admin-users-list.interface';
import {useTranslations} from 'next-intl';
import {useDisclosure} from '@mantine/hooks';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';

/**
 * Provides action handlers and permissions for individual user cards in the admin users list.
 *
 * This hook manages:
 * - Permission requirements for add, edit, and delete/restore actions
 * - Edit modal visibility state
 * - Delete and restore user operations with cache revalidation
 * - Action routing for card menu interactions
 *
 * @param options - The hook options
 * @param options.user - The admin user data for the card
 * @returns Permissions, action handlers, and modal controls for user card operations.
 */
export const useAdminUsersListCardActions = ({user}: {user: IAdminUserData}): IUserActionsHookResult => {
	const t = useTranslations('users_list');

	// Modal visibility control for edit user modal
	const [isEditModalOpen, {open: openEditModal, close: closeEditModal}] = useDisclosure(false);

	// Permission requirements for each action type
	const requiredPermissions = {
		add: SETTINGS_USERS_PERMISSIONS.canCreateAdminUser().requiredPermissions ?? [],
		edit: SETTINGS_USERS_PERMISSIONS.canUpdateAdminUser().requiredPermissions ?? [],
		deleteRestore: SETTINGS_USERS_PERMISSIONS.canDeleteAdminUser().requiredPermissions ?? []
	};

	// Action configuration mapping for delete/restore operations
	const deleteRestoreActionMap = {
		restore: {
			restore: true,
			messageKey: 'user_restored_successfully' as const
		},
		delete: {
			restore: false,
			messageKey: 'user_deleted_successfully' as const
		}
	};

	/**
	 * Handles delete or restore action for the user.
	 * Calls the API, shows success toast, and revalidates the users list cache.
	 * @param options.actionType - Either 'delete' or 'restore'
	 */
	const handleClickDeleteOrRestore = async ({actionType}: {actionType: string}) => {
		const action = deleteRestoreActionMap[actionType as keyof typeof deleteRestoreActionMap];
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

	/**
	 * Routes user card menu actions to appropriate handlers.
	 * Currently supports 'edit' action which opens the edit modal.
	 * @param options.actionType - The action type from the card menu
	 */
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
