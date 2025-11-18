import {useEffect, useMemo} from 'react';
import {useWatch} from 'react-hook-form';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {getDelegationFormSchema} from '@users/_lib/utils/admin-users-list-settings.schema';
import {
	IUserModalFormValues,
	IUseUserModalFormParams,
	IUseUserModalFormReturn
} from '@users/_lib/models/users-list.interface';

export const useUserModalForm = ({
	t,
	baseSchema,
	hiringManagerSchema,
	convertToAdminSchema,
	delegationToggleSchema
}: IUseUserModalFormParams): IUseUserModalFormReturn => {
	const methods = useZodForm<IUserModalFormValues>({
		inputSchema: [
			...baseSchema,
			convertToAdminSchema,
			...hiringManagerSchema,
			delegationToggleSchema,
			...getDelegationFormSchema({
				t,
				isNotSpecified: false,
				selectedUserRoles: []
			})
		],
		shouldUnregister: false
	});

	const selectedUserRoles = useWatch({
		control: methods.control,
		name: 'roles'
	}) as string[] | undefined;

	const isDelegationNotSpecified = !!useWatch({
		control: methods.control,
		name: 'delegation_not_specified'
	});

	const delegationRoles = useWatch({
		control: methods.control,
		name: 'delegation_roles'
	}) as string[] | undefined;

	const delegationFormSchema = useMemo(
		() =>
			getDelegationFormSchema({
				t,
				isNotSpecified: isDelegationNotSpecified,
				selectedUserRoles: Array.isArray(selectedUserRoles)
					? selectedUserRoles
					: []
			}),
		[t, isDelegationNotSpecified, selectedUserRoles]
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

	const isDelegated = !!useWatch({
		control: methods.control,
		name: 'is_delegated'
	});

	useEffect(() => {
		if (isDelegationNotSpecified) {
			methods.clearErrors('delegation_to');
			// Set value to undefined to prevent validation
			methods.setValue('delegation_to', undefined, {
				shouldValidate: false
			});
		}
	}, [isDelegationNotSpecified, methods]);

	// Clear delegation field errors when delegation is disabled
	useEffect(() => {
		if (!isDelegated) {
			methods.clearErrors([
				'delegation_delegatee',
				'delegation_roles',
				'delegation_from',
				'delegation_to',
				'delegation_not_specified'
			]);
		}
	}, [isDelegated, methods]);

	return {
		methods,
		delegationFormSchema
	};
};
