import {
	IUserGroup,
	IUseUserGroupItemReturn
} from '@users/_lib/models/user-group.interface';
import {ITranslateFunction, Errors} from '@bloovo/web-core/models';
import {USER_GROUPS_APIS} from '../constants/apis';
import {
	kbFetch,
	showDangerToast,
	showSuccessToast
} from '@bloovo/web-core/utils';
import {revalidateUserGroupList} from '../utils/users-group';
import {IKbListCardItem} from '@bloovo/web-core/ui';

/**
 * Custom hook for handling user group item actions (delete/restore)
 *
 * @param {ITranslateFunction} params.t - Translation function
 * @param {string} [params.queryString] - Query string for API calls
 * @returns {IUseUserGroupItemReturn} - Object containing handleDeleteOrRestore function
 */
const useUserGroupItemActions = ({
	t,
	queryString
}: {
	t: ITranslateFunction;
	queryString?: string;
}): IUseUserGroupItemReturn => {
	/**
	 * Handles delete or restore action for a user group item
	 * @param {Object} params
	 * @param {string} params.actionType - 'delete' or 'restore'
	 * @param {IKbListCardItem} params.item - The item to act on
	 */
	const handleDeleteOrRestore = async ({
		actionType,
		item
	}: {
		actionType: string;
		item: IKbListCardItem;
	}) => {
		const userGroup = item as unknown as IUserGroup;
		if (actionType === 'delete') {
			await deleteRestoreUserGroup({isRestore: false, userGroup});
		} else if (actionType === 'restore') {
			await deleteRestoreUserGroup({isRestore: true, userGroup});
		}
	};

	/**
	 * Calls API to delete or restore a user group
	 * @param {Object} params
	 * @param {boolean} params.isRestore - Whether to restore (true) or delete (false)
	 * @param {IUserGroup} params.userGroup - The user group object
	 */
	const deleteRestoreUserGroup = async ({
		isRestore = false,
		userGroup
	}: {
		isRestore?: boolean;
		userGroup: IUserGroup;
	}) => {
		if (!userGroup?._id) return;
		const groupName = userGroup.name;
		try {
			await kbFetch(
				`${USER_GROUPS_APIS.DELETE_USER_GROUP({
					userId: userGroup._id
				})}?_restore=${isRestore}`,
				{method: 'DELETE'}
			);
			revalidateUserGroupList({queryString});
			showSuccessToast({
				message: isRestore
					? t('user_group_restored', {groupName})
					: t('user_group_deleted', {groupName})
			});
		} catch (error) {
			showDangerToast({
				title: (error as Errors)?.message,
				message: ''
			});
		}
	};

	return {
		handleDeleteOrRestore
	};
};

export default useUserGroupItemActions;
