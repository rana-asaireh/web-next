import {useDisclosure} from '@mantine/hooks';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import {getGrantedUsersEditSchema} from '@users/_lib/utils/granted-users-schema';
import {
	generateUserDelegationPayload,
	getGrantedUsersDelegationDates,
	getGrantedUsersFormValues
} from '@users/_lib/utils/granted-users-utils';
import {useLocale, useTranslations} from 'next-intl';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useCallback, useEffect, useMemo, useState} from 'react';
import {FieldValues} from 'react-hook-form';
import {kbFetch} from '@bloovo/web-core/utils';
import {useError} from '@bloovo/web-core/hooks';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';
import {IUseEditGrantedUsersReturn} from '@users/_lib/models/granted-users.interface';

/**
 * Manages the edit granted users modal state, form, and submission logic.
 * Handles delegation period updates for granted user roles including form initialization,
 * validation schema generation, and API submission.
 *
 * @param user - The admin user data containing granted roles and delegation information
 * @returns Modal controls, form methods, submit handler, loading state, and schema configuration
 */
export const useEditGrantedUsers = ({
	user
}: {
	user: IAdminUserData;
}): IUseEditGrantedUsersReturn => {
	const locale = useLocale();
	const t = useTranslations();
	const [isLoading, setIsLoading] = useState(false);
	const {setErrors, resetErrors} = useError();

	const [
		isEditGrantedUsersModalOpened,
		{open: openEditGrantedUsersModal, close: closeEditGrantedUsersModal}
	] = useDisclosure(false);

	// get initial delegation dates from user data
	const {delegationFromDate, delegationToDate} =
		getGrantedUsersDelegationDates(user);

	// Generate static form schema with date constraints (dynamic updates handled separately in useGrantedUsersDynamicSchema)
	const grantedUsersInitialEditSchema = useMemo(
		() =>
			getGrantedUsersEditSchema({
				locale,
				t,
				delegationFromDate,
				delegationToDate
			}),
		[locale, t, delegationFromDate, delegationToDate]
	);

	const methods = useZodForm({
		inputSchema: grantedUsersInitialEditSchema
	});

	// Reset form values when modal opens or user data changes
	const resetFormData = useCallback(() => {
		const formValues = getGrantedUsersFormValues(user);
		methods.reset(formValues);
		methods.clearErrors();
	}, [user, methods]);

	useEffect(() => {
		if (!user?.granted_roles) return;
		resetFormData();
	}, [isEditGrantedUsersModalOpened, user?.granted_roles, resetFormData]);

	const onSubmit = useCallback(
		async (formData: FieldValues) => {
			if (!user?._id) return;
			setIsLoading(true);
			resetErrors();

			try {
				await kbFetch<IAdminUserData>(
					ADMIN_USERS_APIS.UPDATE_USER_DELEGATION({userId: user._id}),
					{
						method: 'PUT',
						payload: generateUserDelegationPayload(formData)
					}
				);

				await revalidateByBaseApiKeys({
					keysToRevalidate: [ADMIN_USERS_APIS.GET_USERS_LIST]
				});

				closeEditGrantedUsersModal();
			} catch (error) {
				setErrors(error as Error);
			} finally {
				setIsLoading(false);
			}
		},
		[user, resetErrors, setErrors, closeEditGrantedUsersModal]
	);

	return {
		isEditGrantedUsersModalOpened,
		openEditGrantedUsersModal,
		closeEditGrantedUsersModal,
		methods,
		onSubmit,
		isLoading,
		grantedUsersInitialEditSchema,
		delegationFromDate
	};
};
