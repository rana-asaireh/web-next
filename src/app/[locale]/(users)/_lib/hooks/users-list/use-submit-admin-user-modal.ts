import {
	IUseUserModal,
	IUseSubmitAdminUserModalReturn
} from '@/app/[locale]/(users)/_lib/models/admin-users-list.interface';
import {useAdminUserModalConfig} from './use-admin-user-modal-config';
import {useAdminUsersModalSubmit} from './use-admin-users-modal-submit';

export const useSubmitAdminUserModal = (
	args: IUseUserModal
): IUseSubmitAdminUserModalReturn => {
	const config = useAdminUserModalConfig(args);
	const submit = useAdminUsersModalSubmit({
		methods: config.methods,
		userId: args.userId,
		onSuccess: args.onSuccess,
		createSuccessMessage: config.createSuccessMessage,
		updateSuccessMessage: config.updateSuccessMessage
	});

	return {
		methods: config.methods,
		baseSchema: config.baseSchema,
		hiringManagerSchema: config.hiringManagerSchema,
		delegationSchema: config.delegationSchema,
		delegationFormSchema: config.delegationFormSchema,
		delegationRolesKey: config.delegationRolesKey,
		isDelegated: config.isDelegated,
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
