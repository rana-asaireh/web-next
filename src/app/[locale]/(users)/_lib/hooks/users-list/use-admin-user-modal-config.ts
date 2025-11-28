// use-user-modal.ts
import {useMemo} from 'react';
import {useTranslations} from 'next-intl';
import {useCurrentUser} from '@users/_lib/hooks/use-current-user';
import {isSiteManager as isSiteManagerUtil} from '@users/_lib/utils/user-type';

import {useAdminUserSubmitModalForm} from './use-admin-user-submit-modal-form';
import {useConvertInternalCandidateToAdmin} from './use-convert-internal-candidate-to-admin';
import {useHiringManagerRole} from './use-hiring-manager-role';
import {useEditAdminUserFormInitializer} from './use-edit-admin-user-form-initializer';
import {useHiringManagerToggleGuard} from './use-hiring-manager-toggle-guard';
import {
	IUseUserModal,
	IUserModalFormValues
} from '@/app/[locale]/(users)/_lib/models/admin-users-list.interface';
import {
	getAdminUsersDelegationToggleSchema,
	getAdminUsersHiringManagerConfigSchema,
	getAdminUserModalBaseSchema
} from '@users/_lib/utils/admin-users-list-settings-schema';
import {InputSchema} from '@bloovo/web-core/ui';
import {UseFormReturn} from 'react-hook-form';

interface IUseUserModalConfigReturn {
	methods: UseFormReturn<IUserModalFormValues>;
	baseSchema: InputSchema[];
	hiringManagerSchema: InputSchema[];
	delegationSchema: InputSchema;
	delegationFormSchema: InputSchema[];
	delegationRolesKey: string;
	isDelegated: boolean;
	isHiringManagerSelected: (roles: string[] | string | undefined) => boolean;
	isInternalCandidate: boolean;
	isLoadingUserData: boolean;
	title: string;
	submitLabel: string;
	createSuccessMessage: string;
	updateSuccessMessage: string;
	isEditMode: boolean;
}

export const useAdminUserModalConfig = ({
	userId
}: IUseUserModal): IUseUserModalConfigReturn => {
	const t = useTranslations('users_list');
	const isEditMode = !!userId;

	const {userFullData} = useCurrentUser();
	const isSiteManager = useMemo(
		() => (userFullData ? isSiteManagerUtil({user: userFullData}) : false),
		[userFullData]
	);

	// Form + delegation schema managed by dedicated hook
	const {methods, delegationFormSchema, delegationRolesKey} =
		useAdminUserSubmitModalForm();

	const {hiringManagerRoleId} = useHiringManagerRole();

	// Helper: check if hiring manager role is in selected roles
	const isHiringManagerSelected = (
		roles: string[] | string | undefined
	): boolean => {
		const rolesArray = Array.isArray(roles) ? roles : [];
		if (!hiringManagerRoleId) return false;

		return rolesArray.includes(String(hiringManagerRoleId));
	};

	// Guard toggling behavior based on hiring manager rules
	useHiringManagerToggleGuard({
		isHiringManagerSelected,
		methods
	});

	// Internal candidate flag
	const {isInternalCandidate} = useConvertInternalCandidateToAdmin({
		methods
	});

	const {isLoadingUserData} = useEditAdminUserFormInitializer({
		userId,
		methods
	});

	// --- schemas (generated after isInternalCandidate is determined) ---
	const baseSchema = useMemo(
		() =>
			getAdminUserModalBaseSchema({
				t,
				isEditMode,
				isSiteManager,
				isInternalCandidate
			}),
		[t, isEditMode, isSiteManager, isInternalCandidate]
	);
	const hiringManagerSchema = getAdminUsersHiringManagerConfigSchema({t});
	const delegationSchema = getAdminUsersDelegationToggleSchema({t});

	const title = isEditMode ? t('update_user_details') : t('create_new_user');

	const submitLabel = isEditMode
		? t('update_button_label')
		: t('create_button_label');

	const createSuccessMessage = t('user_created_successfully');
	const updateSuccessMessage = t('user_updated_successfully');

	return {
		methods,
		baseSchema,
		hiringManagerSchema,
		delegationSchema,
		delegationFormSchema,
		delegationRolesKey,
		isDelegated: !!methods.getValues('is_delegated'),
		isHiringManagerSelected,
		isInternalCandidate,
		isLoadingUserData,
		title,
		submitLabel,
		createSuccessMessage,
		updateSuccessMessage,
		isEditMode
	};
};
