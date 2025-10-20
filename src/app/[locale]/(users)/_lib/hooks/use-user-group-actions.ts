import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {FieldValues} from 'react-hook-form';
import {
	kbFetch,
	showDangerToast,
	showSuccessToast
} from '@bloovo/web-core/utils';
import {IKbListCardItem} from '@bloovo/web-core/ui';
import {Errors} from '@bloovo/web-core/models';
import {
	IUserGroup,
	IUseUserGroupActionsReturn
} from '../models/user-group.interface';
import {USER_GROUPS_APIS} from '../constants/apis';
import {revalidateUserGroupList} from '../utils/user-groups';

/**
 * Hook to manage user group CRUD operations and item actions.
 * Handles create, update, delete, and restore operations for user groups.
 *
 * @param {string} [params.queryString] - Query string for revalidation
 * @param {Function} [params.onClose] - Callback to close the modal after successful operations
 * @returns {IUseUserGroupActionsReturn} - Object containing all user group action methods
 */
export const useUserGroupActions = ({
	queryString,
	onClose
}: {
	queryString?: string;
	onClose?: () => void;
}): IUseUserGroupActionsReturn => {
	const t = useTranslations('settings.user_groups');
	const [isSubmittingUserGroup, setIsSubmittingUserGroup] = useState(false);

	/**
	 * Shared request handler for all user group operations.
	 * Sends a request to the specified API endpoint with optional payload,
	 * shows a success or error toast, and revalidates the user group list.
	 *
	 * @param {Object} params - Request parameters.
	 * @param {string} params.apiLink - API endpoint for the request.
	 * @param {string} params.successMessage - Success message to display.
	 * @param {'POST' | 'PUT' | 'DELETE'} params.method - HTTP method.
	 * @param {FieldValues} [params.data] - Optional payload data for the request.
	 */
	const sendRequest = async ({
		apiLink,
		successMessage,
		method,
		data
	}: {
		apiLink: string;
		successMessage: string;
		method: 'POST' | 'PUT' | 'DELETE';
		data?: FieldValues;
	}) => {
		setIsSubmittingUserGroup(true);
		try {
			await kbFetch(apiLink, {
				method,
				...(data && {payload: data})
			});
			await revalidateUserGroupList({queryString});

			showSuccessToast({
				t,
				title: successMessage,
				message: ''
			});

			if (onClose) {
				onClose();
			}
		} catch (error) {
			showDangerToast({
				title: (error as Errors)?.message,
				message: ''
			});
		} finally {
			setIsSubmittingUserGroup(false);
		}
	};

	/**
	 * Creates a new user group using the provided form data.
	 * Shows success or error toast and revalidates the user group list.
	 * @param {FieldValues} data - Form data for creating user group
	 */
	const createUserGroup = async (data: FieldValues) => {
		await sendRequest({
			apiLink: USER_GROUPS_APIS.CREATE_USER_GROUP,
			successMessage: t('created_successfully'),
			method: 'POST',
			data
		});
	};

	/**
	 * Updates an existing user group using the provided form data.
	 * Shows success or error toast and revalidates the user group list.
	 * @param {FieldValues} data - Form data for updating user group
	 * @param {string} userGroupId - ID of the user group to update
	 */
	const updateUserGroup = async (data: FieldValues, userGroupId: string) => {
		if (!userGroupId) return;
		await sendRequest({
			apiLink: USER_GROUPS_APIS.UPDATE_USER_GROUP({
				userId: userGroupId
			}),
			successMessage: t('updated_successfully'),
			method: 'PUT',
			data
		});
	};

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
		const userGroupItem = item as unknown as IUserGroup;
		const isRestore = actionType === 'restore';
		const groupName = userGroupItem.name;

		await sendRequest({
			apiLink: USER_GROUPS_APIS.DELETE_USER_GROUP({
				userId: userGroupItem._id,
				isRestore
			}),
			successMessage: isRestore
				? t('user_group_restored', {groupName})
				: t('user_group_deleted', {groupName}),
			method: 'DELETE'
		});
	};

	return {
		createUserGroup,
		updateUserGroup,
		handleDeleteOrRestore,
		isSubmittingUserGroup
	};
};

export default useUserGroupActions;
