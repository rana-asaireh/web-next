import {useEffect, useMemo} from 'react';
import {useWatch} from 'react-hook-form';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {
	IUserModalFormValues,
	IUseAdminUserSubmitModalFormReturn
} from '@/app/[locale]/(users)/_lib/models/admin-users-list.interface';
import dayjs from 'dayjs';
import {
	getAdminUsersConvertToAdminSchema,
	getAdminUsersDelegationFormSchema,
	getAdminUsersDelegationToggleSchema,
	getAdminUsersHiringManagerConfigSchema,
	getAdminUserModalBaseSchema
} from '@users/_lib/utils/admin-users-list-settings-schema';
import {useTranslations} from 'next-intl';

export const useAdminUserSubmitModalForm =
	(): IUseAdminUserSubmitModalFormReturn => {
		const t = useTranslations('users_list');
		const baseSchema = getAdminUserModalBaseSchema({t});
		const hiringManagerSchema = getAdminUsersHiringManagerConfigSchema({t});
		const convertToAdminSchema = getAdminUsersConvertToAdminSchema({t});
		const delegationToggleSchema = getAdminUsersDelegationToggleSchema({t});

		const methods = useZodForm<IUserModalFormValues>({
			inputSchema: [
				...baseSchema,
				convertToAdminSchema,
				...hiringManagerSchema,
				delegationToggleSchema,
				...getAdminUsersDelegationFormSchema({
					t,
					isNotSpecified: false,
					selectedUserRoles: []
				})
			],
			shouldUnregister: false
		});

		const {control} = methods;

		const selectedUserRoles = useWatch({
			control,
			name: 'roles'
		}) as string[] | undefined;

		const isDelegationNotSpecified = useWatch({
			control,
			name: 'delegation_not_specified'
		});

		const delegationRoles = useWatch({
			control,
			name: 'delegation_roles'
		}) as string[] | undefined;

		const delegationFrom = useWatch({
			control,
			name: 'delegation_from'
		});

		const isDelegated = !!useWatch({
			control,
			name: 'is_delegated'
		});

		const delegationFormSchema = useMemo(
			() =>
				getAdminUsersDelegationFormSchema({
					t,
					isNotSpecified: isDelegationNotSpecified,
					selectedUserRoles: Array.isArray(selectedUserRoles)
						? selectedUserRoles
						: [],
					delegationFrom
				}),
			[t, isDelegationNotSpecified, selectedUserRoles, delegationFrom]
		);

		// Filter out invalid delegation roles when user roles change
		useEffect(() => {
			if (
				!Array.isArray(selectedUserRoles) ||
				selectedUserRoles.length === 0
			) {
				return;
			}

			if (Array.isArray(delegationRoles) && delegationRoles.length > 0) {
				const validDelegationRoles = delegationRoles.filter((role) =>
					selectedUserRoles.includes(role)
				);

				if (validDelegationRoles.length !== delegationRoles.length) {
					methods.setValue('delegation_roles', validDelegationRoles, {
						shouldValidate: true,
						shouldDirty: true
					});
				}
			}
		}, [selectedUserRoles, delegationRoles, methods]);

		useEffect(() => {
			if (isDelegationNotSpecified) {
				methods.clearErrors('delegation_to');
				// Set value to undefined to prevent validation
				methods.setValue('delegation_to', undefined, {
					shouldValidate: false
				});
			}
		}, [isDelegationNotSpecified, methods]);

		const handleDelegationFromChange = () => {
			// if (!delegationFrom) return;

			const currentDelegationTo = methods.getValues('delegation_to');
			if (!currentDelegationTo) return;

			const fromDate = dayjs(delegationFrom);
			const toDate = dayjs(currentDelegationTo);

			const isInvalidDate =
				fromDate.isAfter(toDate) || fromDate.isSame(toDate);

			if (isInvalidDate) {
				methods.clearErrors('delegation_to');
				methods.setValue('delegation_to', '', {
					shouldValidate: false
				});
			}
		};

		const clearDelegationErrors = () => {
			methods.clearErrors([
				'delegation_delegatee',
				'delegation_roles',
				'delegation_from',
				'delegation_to',
				'delegation_not_specified'
			]);
		};

		// Clear delegation_to if delegation_from becomes greater than delegation_to
		useEffect(() => {
			if (delegationFrom) handleDelegationFromChange();
		}, [delegationFrom, methods]);

		// Clear delegation field errors when delegation is disabled
		useEffect(() => {
			if (!isDelegated) clearDelegationErrors();
		}, [isDelegated, methods]);

		return {
			methods,
			delegationFormSchema
		};
	};
