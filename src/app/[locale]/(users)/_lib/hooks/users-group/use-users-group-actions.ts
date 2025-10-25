import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {FieldValues} from 'react-hook-form';
import {
	kbFetch,
	showDangerToast,
	showSuccessToast
} from '@bloovo/web-core/utils';
import {Errors} from '@bloovo/web-core/models';
import {USERS_GROUP_APIS} from '@users/_lib/constants/apis';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {IUseUserGroupActionsReturn} from '@users/_lib/models/users-group/users-group.interface';
import {ActionsType} from '@users/_lib/models/users-group/users-group.types';

/**
 * Hook for managing user group actions like create, update, delete, and restore.
 *
 * @param {object} options - The hook's configuration options.
 * @param {string} [options.queryString] - The query string used for revalidating the user group list via SWR.
 * @param {() => void} [options.closeModal] - An optional function to close a modal after a successful action.
 * @returns {IUseUserGroupActionsReturn} An object containing the `onSubmit` async function and the `isSubmittingUserGroup` boolean state.
 */
export const useUserGroupActions = ({
	queryString,
	closeModal
}: {
	queryString?: string;
	closeModal?: () => void;
}): IUseUserGroupActionsReturn => {
	const t = useTranslations('settings.users_group');
	const [isSubmittingUserGroup, setIsSubmittingUserGroup] = useState(false);

	const usersGroupActions = () => {
		return {
			create: async ({...payload}: FieldValues) => {
				await kbFetch(USERS_GROUP_APIS.CREATE_USERS_GROUP, {
					method: 'POST',
					payload
				});
			},
			update: async ({...payload}: FieldValues) => {
				await kbFetch(
					USERS_GROUP_APIS.UPDATE_USERS_GROUP({
						userId: payload._id
					}),
					{
						method: 'PUT',
						payload
					}
				);
			},
			delete: async ({...payload}: FieldValues) => {
				await kbFetch(
					USERS_GROUP_APIS.DELETE_USERS_GROUP({
						userId: payload._id,
						isRestore: false
					}),
					{
						method: 'DELETE'
					}
				);
			},
			restore: async ({...payload}: FieldValues) => {
				await kbFetch(
					USERS_GROUP_APIS.DELETE_USERS_GROUP({
						userId: payload._id,
						isRestore: true
					}),
					{
						method: 'DELETE'
					}
				);
			}
		};
	};

	const onSubmit = async ({
		formValue,
		actionType
	}: {
		formValue: FieldValues;
		actionType: ActionsType;
	}) => {
		setIsSubmittingUserGroup(true);
		try {
			const actions = usersGroupActions();

			await actions[actionType](formValue);

			showSuccessToast({
				message: getSuccessMessage({
					actionType,
					groupName: formValue.name
				})
			});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [
					USERS_GROUP_APIS.GET_USERS_GROUP({queryString})
				]
			});
			// optional because on edit/delete theres inner modal in webcore
			closeModal?.();
		} catch (error) {
			showDangerToast({
				title: (error as Errors)?.message,
				message: ''
			});
		} finally {
			setIsSubmittingUserGroup(false);
		}
	};

	const getSuccessMessage = ({
		actionType,
		groupName
	}: {
		actionType: 'create' | 'update' | 'delete' | 'restore';
		groupName: string;
	}): string => {
		switch (actionType) {
			case 'create':
				return t('users_group_created_successfully', {groupName});
			case 'update':
				return t('users_group_updated_successfully', {groupName});
			case 'delete':
				return t('users_group_deleted_successfully', {groupName});
			case 'restore':
				return t('users_group_restored_successfully', {groupName});
		}
	};

	return {
		onSubmit,
		isSubmittingUserGroup
	};
};

export default useUserGroupActions;
