import {useDisclosure} from '@mantine/hooks';
import {
	IAdminUserData,
	IUseEditGrantedUsersReturn
} from '@users/_lib/models/user-data.interface';
import {getGrantedUsersEditSchema} from '@users/_lib/utils/granted-users-schema';
import {
	generateUserDelegationPayload,
	getGrantedUsersDelegationDates,
	getGrantedUsersFormValues
} from '@users/_lib/utils/granted-users-utils';
import {useLocale, useTranslations} from 'next-intl';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useCallback, useEffect, useMemo, useState} from 'react';
import {FieldValues, useWatch} from 'react-hook-form';
import {kbFetch} from '@bloovo/web-core/utils';
import {useError} from '@bloovo/web-core/hooks';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {USERS_APIS} from '@users/_lib/constants/apis';

export const useEditGrantedUsers = ({
	user
}: {
	user: IAdminUserData;
}): IUseEditGrantedUsersReturn => {
	const locale = useLocale();
	const t = useTranslations();
	const [isLoading, setIsLoading] = useState(false);
	const [isFormDataReady, setIsFormDataReady] = useState(false);
	const {setErrors, resetErrors} = useError();
	const [
		isEditGrantedUsersModalOpened,
		{open: openEditGrantedUsersModal, close: closeEditGrantedUsersModal}
	] = useDisclosure(false);
	const {delegationFromDate, delegationToDate, initialNotSpecified} =
		getGrantedUsersDelegationDates(user);
	const methods = useZodForm({
		inputSchema: getGrantedUsersEditSchema({
			locale,
			t,
			delegationFromDate,
			delegationToDate,
			isNotSpecified: initialNotSpecified
		})
	});
	const notSpecified = useWatch({
		control: methods.control,
		name: 'not_specified'
	});
	const currentDelegationFrom = useWatch({
		control: methods.control,
		name: 'delegation_from'
	}) as Date | undefined;
	const currentDelegationTo = useWatch({
		control: methods.control,
		name: 'delegation_to'
	}) as Date | undefined;
	const grantedUsersEditSchema = useMemo(
		() =>
			getGrantedUsersEditSchema({
				locale,
				t,
				delegationFromDate,
				delegationToDate,
				isNotSpecified: notSpecified ?? initialNotSpecified,
				currentDelegationFrom,
				currentDelegationTo
			}),
		[
			locale,
			t,
			delegationFromDate,
			delegationToDate,
			notSpecified,
			initialNotSpecified,
			currentDelegationFrom,
			currentDelegationTo
		]
	);

	useEffect(() => {
		if (notSpecified) {
			methods.setValue('delegation_to', '');
			methods.clearErrors('delegation_to');
		} else {
			methods.trigger('delegation_to');
		}
	}, [notSpecified, methods]);

	useEffect(() => {
		if (!user?.granted_roles) {
			setIsFormDataReady(false);

			return;
		}

		setIsFormDataReady(false);
		methods.reset(getGrantedUsersFormValues(user));
		methods.clearErrors();
		setIsFormDataReady(true);
	}, [isEditGrantedUsersModalOpened, user, methods]);

	const onSubmit = useCallback(
		async (data: FieldValues) => {
			if (!user?._id) return;
			setIsLoading(true);
			resetErrors();
			try {
				await kbFetch<IAdminUserData>(
					USERS_APIS.UPDATE_USER_DELEGATION({userId: user._id}),
					{
						method: 'PUT',
						payload: generateUserDelegationPayload(data)
					}
				);
				revalidateByBaseApiKeys({
					keysToRevalidate: [USERS_APIS.GET_USERS_LIST]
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
		isFormDataReady,
		grantedUsersEditSchema
	};
};
