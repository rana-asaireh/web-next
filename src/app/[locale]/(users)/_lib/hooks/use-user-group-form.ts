import {useEffect, useState} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {FieldValues, UseFormReturn} from 'react-hook-form';
import {
	kbFetch,
	showDangerToast,
	showSuccessToast
} from '@bloovo/web-core/utils';
import {IKbModalSchema} from '@bloovo/web-core/ui';
import {Errors} from '@bloovo/web-core/models';
import {
	IUserGroup,
	IUseUseGroupFormReturn
} from '../models/user-group.interface';
import {USER_GROUPS_APIS} from '../constants/apis';
import {revalidateUserGroupList} from '../utils/users-group';
import {formatFieldData} from '@core-adapter/_lib/utils/forms';

/**
 * Custom hook to manage user group form logic for create and update operations.
 * Handles form state, submission, and modal schema for user group management.
 *
 * @param {IUserGroup} [params.userGroup] - The user group object for edit mode
 * @param {string} [params.queryString] - Query string for revalidation
 * @param {UseFormReturn<FieldValues>} params.methods - React Hook Form methods
 * @param {Function} params.onClose - Callback to close the modal
 * @returns {IUseUseGroupFormReturn} - Object containing onSubmit and modalSchema
 */
export const useUserGroupForm = ({
	userGroup,
	queryString,
	methods,
	onClose,
	isUserGroupModalOpen
}: {
	userGroup?: IUserGroup;
	queryString?: string;
	methods: UseFormReturn<FieldValues>;
	onClose: () => void;
	isUserGroupModalOpen: boolean;
}): IUseUseGroupFormReturn => {
	const t = useTranslations('settings');
	const isEditMode = !!userGroup?.name;
	const [isLoading, setIsLoading] = useState(false);
	// Watch the role field to update users dropdown dynamically
	const selectedRole = methods.watch('role');
	const locale = useLocale();

	/**
	 * Resets the admins field in the form to an empty array.
	 */
	const resetUsersField = () => {
		methods.setValue('admins', []);
	};

	// Reset users field when role changes
	useEffect(() => {
		// Only reset admins if this is NOT the initial load and role actually changed
		// Check if we have an existing userGroup and the role is different from the initial value
		if (
			selectedRole &&
			userGroup?.role &&
			selectedRole !== userGroup.role?._id
		) {
			resetUsersField();
		}
	}, [selectedRole, userGroup, methods]);

	// Reset form when userGroup changes
	useEffect(() => {
		if (!isUserGroupModalOpen) return;
		if (isEditMode && userGroup) {
			const formData = {
				name: userGroup.name,
				...formatFieldData({
					name: 'admins',
					data: userGroup.admins,
					translationKey: 'full_name',
					locale
				}),
				...formatFieldData({
					name: 'role',
					data: userGroup.role,
					translationKey: 'name',
					locale
				})
			};
			methods.reset(formData);
		} else {
			methods.reset({
				name: '',
				role: '',
				admins: []
			});
		}
	}, [isUserGroupModalOpen, userGroup, isEditMode, methods, locale]);

	/**
	 * Creates a new user group using the provided form data.
	 * Shows success or error toast and revalidates the user group list.
	 * @param {FieldValues} data - Form data for creating user group
	 */
	/**
	 * Shared request handler for creating/updating user groups.
	 * @param {FieldValues} data - Form data for user group
	 * @param {Object} params - Request params
	 * @param {string} params.apiLink - API endpoint for the request
	 * @param {string} params.suceessMessage - Translation key for success toast
	 * @param {'POST' | 'PUT'} params.method - HTTP method
	 */
	const sendRequest = async (
		data: FieldValues,
		{
			apiLink,
			suceessMessage,
			method
		}: {apiLink: string; suceessMessage: string; method: 'POST' | 'PUT'}
	) => {
		setIsLoading(true);
		try {
			await kbFetch(apiLink, {
				method,
				payload: data
			});
			await revalidateUserGroupList({queryString});

			showSuccessToast({
				t,
				title: t(suceessMessage),
				message: ''
			});

			onClose();
		} catch (error) {
			showDangerToast({
				title: (error as Errors)?.message,
				message: ''
			});
		} finally {
			setIsLoading(false);
		}
	};

	const createUserGroup = async (data: FieldValues) => {
		await sendRequest(data, {
			apiLink: USER_GROUPS_APIS.CREATE_USER_GROUP,
			suceessMessage: 'user_groups.created_successfully',
			method: 'POST'
		});
	};

	/**
	 * Updates an existing user group using the provided form data.
	 * Shows success or error toast and revalidates the user group list.
	 * @param {FieldValues} data - Form data for updating user group
	 */
	const updateUserGroup = async (data: FieldValues) => {
		if (!userGroup?._id) return;
		await sendRequest(data, {
			apiLink: USER_GROUPS_APIS.UPDATE_USER_GROUP({
				userId: userGroup._id
			}),
			suceessMessage: 'user_groups.updated_successfully',
			method: 'PUT'
		});
	};

	/**
	 * Handles form submission for creating or updating a user group.
	 * @param {FieldValues} data - Form data
	 */
	const onSubmit = async (data: FieldValues) => {
		if (isEditMode) {
			await updateUserGroup(data);
		} else {
			await createUserGroup(data);
		}
	};

	const title = isEditMode ? 'user_groups.update' : 'user_groups.create';
	const submitLabel = isEditMode ? 'update' : 'create';

	/**
	 * Modal schema configuration for the user group form modal.
	 * @type {IKbModalSchema}
	 */
	const modalSchema: IKbModalSchema = {
		title: t(title),
		size: 'md',
		type: 'submit',
		closeIcon: true,
		closeLabel: t('close'),
		submitLabel: t(submitLabel)
	};

	return {
		onSubmit,
		modalSchema,
		isLoading
	};
};
