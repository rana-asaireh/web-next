import {useEffect} from 'react';
import {useLocale} from 'next-intl';
import {FieldValues, UseFormReturn} from 'react-hook-form';
import {
	IUserGroup,
	IUseUseGroupFormReturn
} from '../models/user-group.interface';
import {useUserGroupActions} from './use-user-group-actions';

/**
 * Custom hook to manage user group form logic.
 * Handles form state management and delegates CRUD operations to useUserGroupActions.
 *
 * @param {IUserGroup} [params.userGroup] - The user group object for edit mode
 * @param {string} [params.queryString] - Query string for revalidation
 * @param {UseFormReturn<FieldValues>} params.methods - React Hook Form methods
 * @param {Function} params.onClose - Callback to close the modal
 * @param {boolean} params.isUserGroupModalOpen - Modal open state
 * @returns {IUseUseGroupFormReturn} - Object containing onSubmit and isLoading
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
	const isEditMode = !!userGroup?.name;
	const locale = useLocale();

	const {createUserGroup, updateUserGroup, isSubmittingUserGroup} =
		useUserGroupActions({
			queryString,
			onClose
		});

	useEffect(() => {
		if (!isUserGroupModalOpen) return;
		if (isEditMode && userGroup) {
			const formData = {
				name: userGroup.name,
				role: userGroup?.role?._id || '',
				admins: userGroup?.admins?.map((admin) => admin._id) || []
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
	 * Handles form submission by delegating to the appropriate CRUD operation.
	 * @param {FieldValues} data - Form data
	 */
	const onSubmit = async (data: FieldValues) => {
		if (isEditMode && userGroup?._id) {
			await updateUserGroup(data, userGroup._id);
		} else {
			await createUserGroup(data);
		}
	};

	return {
		onSubmit,
		isLoading: isSubmittingUserGroup
	};
};
