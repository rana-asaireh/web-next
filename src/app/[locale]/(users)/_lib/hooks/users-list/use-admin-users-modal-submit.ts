import {useState} from 'react';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {
	IUserModalFormValues,
	IUserGrantedRolesPayload
} from '@/app/[locale]/(users)/_lib/models/admin-users-list.interface';
import {UseFormReturn} from 'react-hook-form';

interface UseUserModalSubmitArgs {
	methods: UseFormReturn<IUserModalFormValues>;
	userId?: string;
	onSuccess?: () => void;
	createSuccessMessage: string;
	updateSuccessMessage: string;
}

interface UseUserModalSubmitReturn {
	isSubmitting: boolean;
	error: Error | null;
	onSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
}

export const useAdminUsersModalSubmit = ({
	methods,
	userId,
	onSuccess,
	createSuccessMessage,
	updateSuccessMessage
}: UseUserModalSubmitArgs): UseUserModalSubmitReturn => {
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [error, setError] = useState<Error | null>(null);

	const generateDelegationPayload = (
		data: IUserModalFormValues
	): IUserGrantedRolesPayload => {
		const {
			delegation_not_specified,
			delegation_from,
			delegation_to,
			delegation_roles,
			delegation_delegatee
		} = data;

		const rolesValue = delegation_roles ?? [];
		const granted: IUserGrantedRolesPayload = {
			roles: Array.isArray(rolesValue) ? rolesValue : [],
			not_specified: !!delegation_not_specified
		};

		if (delegation_delegatee) {
			granted.delegatee = delegation_delegatee;
		}
		if (delegation_from) {
			granted.delegation_from = String(delegation_from);
		}
		if (!delegation_not_specified && delegation_to) {
			granted.delegation_to = String(delegation_to);
		}

		return granted;
	};

	const setDefaultDelegationPeriod = () => {
		methods.clearErrors('delegation_to');
		methods.setValue('delegation_to', undefined, {
			shouldValidate: false
		});
	};

	const resetDelegationFields = ({
		delegationFields
	}: {
		delegationFields: Array<keyof IUserModalFormValues>;
	}) => {
		methods.clearErrors(delegationFields);
		delegationFields.forEach((field) => {
			methods.setValue(field, undefined, {shouldValidate: false});
		});
	};

	const handleFormSubmit = async (data: IUserModalFormValues) => {
		if (data.delegation_not_specified) setDefaultDelegationPeriod();

		setIsSubmitting(true);
		setError(null);

		try {
			const payload: IUserModalFormValues & {
				granted_roles?: IUserGrantedRolesPayload;
			} = {
				...data,
				can_request_job: data.can_request_job ?? true,
				can_receive_applicant: data.can_receive_applicant ?? true,
				convert_internal_candidate:
					data.convert_internal_candidate?.includes(
						'convert_internal_candidate'
					) ?? false,
				is_delegated: !!data.is_delegated
			};

			if (payload.is_delegated) {
				payload.granted_roles = generateDelegationPayload(data);
			}

			const adminUserActions = ({id}: {id?: string}) => ({
				create: async () => {
					await kbFetch(ADMIN_USERS_APIS.CREATE_USER, {
						method: 'POST',
						payload
					});
					showSuccessToast({
						message: createSuccessMessage
					});
				},
				update: async () => {
					await kbFetch(ADMIN_USERS_APIS.UPDATE_USER({id: id!}), {
						method: 'PUT',
						payload
					});
					showSuccessToast({
						message: updateSuccessMessage
					});
				}
			});

			const action = userId ? 'update' : 'create';
			await adminUserActions({id: userId})[action]();

			await revalidateByBaseApiKeys({
				keysToRevalidate: [ADMIN_USERS_APIS.GET_USERS_LIST]
			});
			onSuccess?.();
		} catch (e) {
			setError(e as Error);
		} finally {
			setIsSubmitting(false);
		}
	};

	const validateAndSubmitExcludingDelegationFields = async ({
		delegationFields,
		isDelegated
	}: {
		delegationFields: Array<keyof IUserModalFormValues>;
		isDelegated: boolean;
	}) => {
		const allFields = methods.getValues();

		const fieldsToValidate = Object.keys(allFields).filter((key) => {
			if (!isDelegated) {
				return !delegationFields.includes(
					key as keyof IUserModalFormValues
				);
			}

			// Exclude only delegation_to when not_specified is true
			return key !== 'delegation_to';
		});

		const isValid = await methods.trigger(
			fieldsToValidate as Array<keyof IUserModalFormValues>
		);

		if (isValid) {
			await handleFormSubmit(allFields);
		}
	};

	const onSubmit = async (e?: React.BaseSyntheticEvent) => {
		const currentNotSpecified = !!methods.getValues(
			'delegation_not_specified'
		);
		const currentIsDelegated = !!methods.getValues('is_delegated');

		const delegationFields: Array<keyof IUserModalFormValues> = [
			'delegation_delegatee',
			'delegation_roles',
			'delegation_from',
			'delegation_to',
			'delegation_not_specified'
		];

		if (currentNotSpecified) {
			methods.clearErrors('delegation_to');
			methods.setValue('delegation_to', undefined, {
				shouldValidate: false
			});
		}

		if (!currentIsDelegated) resetDelegationFields({delegationFields});

		if (currentNotSpecified || !currentIsDelegated) {
			await validateAndSubmitExcludingDelegationFields({
				delegationFields,
				isDelegated: currentIsDelegated
			});

			return;
		}

		return methods.handleSubmit(handleFormSubmit)(e);
	};

	return {
		isSubmitting,
		error,
		onSubmit
	};
};
