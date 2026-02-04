import {useEffect, useState} from 'react';
import {FieldValues} from 'react-hook-form';
import {useDisclosure} from '@mantine/hooks';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import {
	getGrantedUsersEditSchema,
	getGrantedUsersDelegationPeriodSchema,
	getGrantedUsersValidationSchema
} from '@users/_lib/utils/granted-users-schema';
import {generateUserDelegationPayload, getGrantedUsersFormValues} from '@users/_lib/utils/granted-users-utils';
import {useLocale, useTranslations} from 'next-intl';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {useError} from '@bloovo/web-core/hooks';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';
import {IUseEditGrantedUsersReturn} from '@users/_lib/models/granted-users.interface';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';

/**
 * Manages the edit granted users modal state, form, and submission logic.
 * Handles delegation period updates for granted user roles including form initialization,
 * validation schema generation, and API submission.
 *
 * @param user - The admin user data containing granted roles and delegation information
 * @returns Modal controls, form methods, submit handler, loading state, and schema configuration
 */
export const useEditGrantedUsers = ({user}: {user: IAdminUserData}): IUseEditGrantedUsersReturn => {
	const locale = useLocale();
	const t = useTranslations();
	const [isLoading, setIsLoading] = useState(false);
	const {setErrors, resetErrors} = useError();

	const [isEditGrantedUsersModalOpened, {open: openEditGrantedUsersModal, close: closeEditGrantedUsersModal}] =
		useDisclosure(false);

	// Get initial form values
	const initialFormValues = getGrantedUsersFormValues(user);

	const baseGrantedUsersEditSchema = getGrantedUsersEditSchema({locale, t});
	const initialDelegationFromDate = initialFormValues.delegation_from as Date | undefined;

	const completeSchema = [
		...baseGrantedUsersEditSchema,
		getGrantedUsersDelegationPeriodSchema({
			t,
			locale,
			delegationFromDate: initialDelegationFromDate
		})
	];
	const grantedUsersSchema = getGrantedUsersValidationSchema(completeSchema);

	const methods = useZodForm<FieldValues>({
		inputSchema: grantedUsersSchema,
		validateDependencyFields: true,
		defaultValues: initialFormValues,
		mode: 'onChange'
	});
	const notSpecified = methods.watch('not_specified');

	useEffect(() => {
		if (notSpecified) {
			methods.setValue('delegation_to', '');
		}
	}, [notSpecified]);

	const onSubmit = async (formData: FieldValues) => {
		if (!user?._id) return;
		setIsLoading(true);
		resetErrors();
		try {
			await kbFetch<IAdminUserData>(ADMIN_USERS_APIS.UPDATE_USER_DELEGATION({userId: user._id}), {
				method: 'PUT',
				payload: generateUserDelegationPayload(formData)
			});

			await revalidateByBaseApiKeys({
				keysToRevalidate: [ADMIN_USERS_APIS.GET_USERS_LIST]
			});
			showSuccessToast({
				title: t('granted_users.updated_successfully'),
				message: ''
			});
			closeEditGrantedUsersModal();
		} catch (error) {
			setErrors(error as Error);
		} finally {
			setIsLoading(false);
		}
	};

	const onCloseGrantedUserModal = () => {
		methods.reset();
		closeEditGrantedUsersModal();
	};

	return {
		isEditGrantedUsersModalOpened,
		openEditGrantedUsersModal,
		closeEditGrantedUsersModal: onCloseGrantedUserModal,
		methods,
		onSubmit,
		isLoading,
		grantedUsersSchema
	};
};
