import {useEffect} from 'react';
import {useLocale} from 'next-intl';
import {FieldValues, UseFormReturn} from 'react-hook-form';
import {
	IUserGroup,
	IUseUseGroupFormReturn
} from '@users/_lib/models/users-group/users-group.interface';
import {useUserGroupActions} from './use-users-group-actions';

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

	const {onSubmit: submitForm, isSubmittingUserGroup} = useUserGroupActions({
		queryString,
		closeModal: onClose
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
		await submitForm({
			formValue: {...data, _id: userGroup?._id},
			actionType: isEditMode ? 'update' : 'create'
		});
	};

	return {
		onSubmit,
		isLoading: isSubmittingUserGroup
	};
};
