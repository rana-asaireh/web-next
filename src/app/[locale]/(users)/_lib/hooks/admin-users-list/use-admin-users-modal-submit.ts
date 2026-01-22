import {useState} from 'react';
import {revalidateByBaseApiKeys, revalidateByExactMatchApiKeys} from '@core-adapter/_lib/utils/swr';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';
import {formatDateByPattern, kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {
	IUserModalFormValues,
	IUserGrantedRolesPayload,
	IUseUserModalSubmitArgs,
	IUseUserModalSubmitReturn
} from '@users/_lib/models/admin-users-list.interface';
import {useError} from '@bloovo/web-core/hooks';

/**
 * Handles form submission logic for the admin user create/edit modal.
 *
 * This hook manages:
 * - Form submission with create/update API calls
 * - Delegation payload generation when delegation is enabled
 * - Conditional field validation (excluding delegation fields when disabled)
 * - Success/error state management and cache revalidation
 *
 * @param options - The hook options
 * @param options.methods - React Hook Form methods instance
 * @param options.userId - Optional user ID for edit mode (undefined for create)
 * @param options.onSuccess - Callback invoked after successful submission
 * @param options.createSuccessMessage - Toast message for successful user creation
 * @param options.updateSuccessMessage - Toast message for successful user update
 * @returns Submission state (isSubmitting, error) and the onSubmit handler.
 */
export const useAdminUsersModalSubmit = ({
	methods,
	userId,
	onSuccess,
	createSuccessMessage,
	updateSuccessMessage
}: IUseUserModalSubmitArgs): IUseUserModalSubmitReturn => {
	// Submission state tracking
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [error, setError] = useState<Error | null>(null);
	const {setErrors} = useError();

	/**
	 * Transforms delegation form values into the API payload structure.
	 * @param data - The form values containing delegation fields
	 * @returns The formatted delegation payload for the API
	 */
	const generateDelegationPayload = (data: IUserModalFormValues): IUserGrantedRolesPayload => {
		const {delegation_not_specified, delegation_from, delegation_to, delegation_roles, delegation_delegatee} = data;

		const rolesValue = delegation_roles ?? [];
		const granted: IUserGrantedRolesPayload = {
			roles: Array.isArray(rolesValue) ? rolesValue : [],
			not_specified: !!delegation_not_specified
		};

		if (delegation_delegatee) {
			granted.delegatee = delegation_delegatee;
		}
		if (delegation_from) {
			granted.delegation_from = formatDateByPattern({
				date: delegation_from,
				pattern: 'YYYY-MM-DD',
				isUTC: true
			});
		}
		// Only include end date if "not specified" is not checked
		if (!delegation_not_specified && delegation_to) {
			granted.delegation_to = formatDateByPattern({
				date: delegation_to,
				pattern: 'YYYY-MM-DD',
				isUTC: true
			});
		}

		return granted;
	};

	/**
	 * Clears the delegation end date field and its errors.
	 * Used when "not specified" is checked.
	 */
	const setDefaultDelegationPeriod = () => {
		methods.clearErrors('delegation_to');
		methods.setValue('delegation_to', undefined, {
			shouldValidate: false
		});
	};

	/**
	 * Resets all delegation-related fields and clears their errors.
	 * @param options.delegationFields - Array of delegation field names to reset
	 */
	const resetDelegationFields = ({delegationFields}: {delegationFields: Array<keyof IUserModalFormValues>}) => {
		methods.clearErrors(delegationFields);
		delegationFields.forEach((field) => {
			methods.setValue(field, undefined, {shouldValidate: false});
		});
	};

	/**
	 * Factory that returns create/update action handlers.
	 * Each handler calls the appropriate API and shows a success toast.
	 * @param options.id - User ID for update operations
	 * @param options.payload - The form data to submit
	 */
	const adminUserActions = ({id, payload}: {id?: string; payload: IUserModalFormValues}) => ({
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

	/**
	 * Core form submission handler.
	 * Prepares the payload, includes delegation data if enabled, and calls the appropriate API.
	 * @param data - The validated form values
	 */
	const handleFormSubmit = async (data: IUserModalFormValues) => {
		if (data.delegation_not_specified) setDefaultDelegationPeriod();
		setIsSubmitting(true);
		setError(null);
		try {
			// Build the final payload with default values and transformed fields
			const payload: IUserModalFormValues & {
				granted_roles?: IUserGrantedRolesPayload;
			} = {
				...data,
				can_request_job: data.can_request_job ?? true,
				can_receive_applicant: data.can_receive_applicant ?? true,
				convert_internal_candidate: data.convert_internal_candidate,
				is_delegated: !!data.is_delegated
			};

			// Attach delegation payload only when delegation is enabled
			if (payload.is_delegated) {
				payload.granted_roles = generateDelegationPayload(data);
			}

			// Execute create or update based on userId presence
			const action = userId ? 'update' : 'create';
			await adminUserActions({id: userId, payload})[action]();

			// Refresh the users list cache also the granted users list cache
			await Promise.all([
				revalidateByBaseApiKeys({
					keysToRevalidate: [ADMIN_USERS_APIS.GET_USERS_LIST]
				}),
				revalidateByExactMatchApiKeys({
					keysToRevalidate: [`${ADMIN_USERS_APIS.GET_USERS_LIST}?page=1&filter=active&is_delegated=true`]
				})
			]);

			methods.reset();
			onSuccess?.();
		} catch (e) {
			setError(e as Error);
			setErrors(e as Error);
		} finally {
			setIsSubmitting(false);
		}
	};

	/**
	 * Validates and submits the form while excluding delegation fields from validation.
	 * Used when delegation is disabled or "not specified" is checked.
	 * @param options.delegationFields - Fields to exclude from validation
	 * @param options.isDelegated - Whether delegation is currently enabled
	 */
	const validateAndSubmitExcludingDelegationFields = async ({
		delegationFields,
		isDelegated
	}: {
		delegationFields: Array<keyof IUserModalFormValues>;
		isDelegated: boolean;
	}) => {
		const allFields = methods.getValues();
		// Determine which fields to validate based on delegation state
		const fieldsToValidate = Object.keys(allFields).filter((key) => {
			if (!isDelegated) {
				return !delegationFields.includes(key as keyof IUserModalFormValues);
			}

			// Exclude only delegation_to when not_specified is true
			return key !== 'delegation_to';
		});
		const isValid = await methods.trigger(fieldsToValidate as Array<keyof IUserModalFormValues>);
		if (isValid) {
			await handleFormSubmit(allFields);
		}
	};

	/**
	 * Clears delegation end date field and errors when "not specified" is checked.
	 */
	const clearErrorOfDelegationToWhenNotSpecified = () => {
		methods.clearErrors('delegation_to');
		methods.setValue('delegation_to', undefined, {
			shouldValidate: false
		});
	};

	/**
	 * Main submit handler exposed to the form.
	 * Handles conditional validation based on delegation settings before submission.
	 * @param e - Optional form event
	 */
	const onSubmit = async (e?: React.BaseSyntheticEvent) => {
		// Read current delegation-related states
		const currentNotSpecified = !!methods.getValues('delegation_not_specified');
		const currentIsDelegated = !!methods.getValues('is_delegated');
		const delegationFields: Array<keyof IUserModalFormValues> = [
			'delegation_delegatee',
			'delegation_roles',
			'delegation_from',
			'delegation_to',
			'delegation_not_specified'
		];

		// Clear end date when "not specified" is checked
		if (currentNotSpecified) {
			clearErrorOfDelegationToWhenNotSpecified();
		}

		// Reset all delegation fields when delegation is disabled
		if (!currentIsDelegated) resetDelegationFields({delegationFields});

		// Use conditional validation when delegation has special states
		if (currentNotSpecified || !currentIsDelegated) {
			await validateAndSubmitExcludingDelegationFields({
				delegationFields,
				isDelegated: currentIsDelegated
			});

			return;
		}

		// Standard form submission with full validation
		return methods.handleSubmit(handleFormSubmit)(e);
	};

	return {
		isSubmitting,
		error,
		onSubmit
	};
};
