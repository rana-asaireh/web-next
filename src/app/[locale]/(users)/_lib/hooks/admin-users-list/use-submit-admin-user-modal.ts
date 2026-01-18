import {IUseUserModal, IUseSubmitAdminUserModalReturn} from '@users/_lib/models/admin-users-list.interface';
import {useAdminUserModalConfig} from '@users/_lib/hooks/admin-users-list/use-admin-user-modal-config';
import {useAdminUsersModalSubmit} from '@users/_lib/hooks/admin-users-list/use-admin-users-modal-submit';

/**
 * Combines modal configuration and submission logic for the admin user modal.
 *
 * This hook serves as a facade that composes:
 * - `useAdminUserModalConfig` for form setup, schemas, and UI configuration
 * - `useAdminUsersModalSubmit` for form submission and state management
 *
 * Use this hook in the modal component to get all required props in one place.
 *
 * @param args - The hook options
 * @param args.userId - Optional user ID for edit mode (undefined for create)
 * @param args.onSuccess - Callback invoked after successful form submission
 * @returns Combined configuration and submission state for the admin user modal.
 */
export const useSubmitAdminUserModal = (args: IUseUserModal): IUseSubmitAdminUserModalReturn => {
	// Get modal configuration: form methods, schemas, and UI labels
	const config = useAdminUserModalConfig(args);

	// Get submission logic: handlers and loading/error states
	const submit = useAdminUsersModalSubmit({
		methods: config.methods,
		userId: args.userId,
		onSuccess: args.onSuccess,
		createSuccessMessage: config.createSuccessMessage,
		updateSuccessMessage: config.updateSuccessMessage
	});

	// Combine config and submit into a single return object
	return {
		methods: config.methods,
		baseSchema: config.baseSchema,
		hiringManagerSchema: config.hiringManagerSchema,
		delegationSchema: config.delegationSchema,
		delegationFormSchema: config.delegationFormSchema,
		delegationRolesKey: config.delegationRolesKey,
		isDelegated: config.isDelegated(),
		isHiringManagerSelected: config.isHiringManagerSelected,
		isInternalCandidate: config.isInternalCandidate,
		isSubmitting: submit.isSubmitting,
		isLoadingUserData: config.isLoadingUserData,
		error: submit.error,
		onSubmit: submit.onSubmit,
		submitLabel: config.submitLabel,
		title: config.title
	};
};
