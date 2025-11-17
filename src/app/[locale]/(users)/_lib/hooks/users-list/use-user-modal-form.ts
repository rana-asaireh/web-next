import {useEffect, useMemo} from 'react';
import {useWatch} from 'react-hook-form';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {getDelegationFormSchema} from '@users/_lib/utils/users-list/user-modal.schema';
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
		shouldUnregister: true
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

	useEffect(() => {
		if (isDelegationNotSpecified) {
			methods.clearErrors('delegation_to');
			methods.unregister('delegation_to', {keepValue: false});
		}
	}, [isDelegationNotSpecified, methods]);

	return {
		methods,
		delegationFormSchema
	};
};
