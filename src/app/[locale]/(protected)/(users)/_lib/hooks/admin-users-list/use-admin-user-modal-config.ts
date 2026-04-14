import {useMemo} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {useCurrentUser} from '@users/_lib/hooks/use-current-user';
import {isSiteManager as isSiteManagerUtil} from '@users/_lib/utils/user-type';

import {useAdminUserSubmitModalForm} from '@users/_lib/hooks/admin-users-list/use-admin-user-submit-modal-form';
import {useConvertInternalCandidateToAdmin} from '@users/_lib/hooks/admin-users-list/use-convert-internal-candidate-to-admin';
import {useHiringManagerRole} from '@users/_lib/hooks/admin-users-list/use-hiring-manager-role';
import {useEditAdminUserFormInitializer} from '@users/_lib/hooks/admin-users-list/use-edit-admin-user-form-initializer';
import {useHiringManagerToggleGuard} from '@users/_lib/hooks/admin-users-list/use-hiring-manager-toggle-guard';
import {IUseUserModal, IUseUserModalConfigReturn} from '@users/_lib/models/admin-users-list.interface';
import {
	getAdminUsersDelegationToggleSchema,
	getAdminUsersHiringManagerConfigSchema,
	getAdminUserModalBaseSchema
} from '@users/_lib/utils/admin-users-list-settings-schema';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';

/**
 * Configures the admin user modal for create/edit operations.
 *
 * This hook centralizes all the configuration logic for the admin user modal, including:
 * - Form state management and validation schemas
 * - Hiring manager role detection and toggle guards
 * - Internal candidate conversion handling
 * - Edit mode data initialization
 * - Localized labels and messages
 *
 * @param options - The hook options
 * @param options.userId - Optional user ID. If provided, the modal operates in edit mode; otherwise, create mode.
 * @returns Configuration object containing form methods, schemas, flags, and localized strings for the modal.
 */
export const useAdminUserModalConfig = ({userId}: IUseUserModal): IUseUserModalConfigReturn => {
	const t = useTranslations('users_list');
	const locale = useLocale().toUpperCase() as LANGUAGES_ABBREVIATION;
	// Determines whether the modal is editing an existing user or creating a new one
	const isEditMode = !!userId;

	// Retrieves the current user data to check site manager permissions
	const {userFullData} = useCurrentUser();
	const isSiteManager = useMemo(
		() => (userFullData ? isSiteManagerUtil({user: userFullData}) : false),
		[userFullData]
	);

	// Initializes form methods and delegation-related schema configuration
	const {methods, delegationFormSchema, delegationRolesKey, isDelegated} = useAdminUserSubmitModalForm();

	// Fetches the hiring manager role ID for role-based logic
	const {hiringManagerRoleId} = useHiringManagerRole();

	/**
	 * Checks if the hiring manager role is included in the selected roles array.
	 * @param roles - The selected roles (array or single value)
	 * @returns True if hiring manager role is selected, false otherwise
	 */
	const isHiringManagerSelected = (roles: string[] | string | undefined): boolean => {
		const rolesArray = Array.isArray(roles) ? roles : [];
		if (!hiringManagerRoleId) return false;

		return rolesArray.includes(String(hiringManagerRoleId));
	};

	// Enforces toggle behavior rules when hiring manager role is selected/deselected
	useHiringManagerToggleGuard({
		isHiringManagerSelected,
		methods
	});

	// Detects if the user being edited was originally an internal candidate
	const {isInternalCandidate} = useConvertInternalCandidateToAdmin({
		methods
	});

	// Loads and populates existing user data when in edit mode
	const {isLoadingUserData} = useEditAdminUserFormInitializer({
		userId,
		methods
	});

	// Base form schema - adapts fields based on mode, permissions, and candidate status
	const baseSchema = useMemo(
		() =>
			getAdminUserModalBaseSchema({
				t,
				isEditMode,
				isSiteManager,
				isInternalCandidate,
				locale
			}),
		[t, isEditMode, isSiteManager, isInternalCandidate]
	);

	// Schema for hiring manager configuration fields
	const hiringManagerSchema = getAdminUsersHiringManagerConfigSchema({t});

	// Schema for delegation toggle field
	const delegationSchema = getAdminUsersDelegationToggleSchema({t});

	// Localized modal title based on create/edit mode
	const title = isEditMode ? t('update_user_details') : t('create_new_user');

	// Localized submit button label based on create/edit mode
	const submitLabel = isEditMode ? t('update_button_label') : t('create_button_label');

	// Success toast messages for create and update operations
	const createSuccessMessage = t('user_created_successfully');
	const updateSuccessMessage = t('user_updated_successfully');

	return {
		methods,
		baseSchema,
		hiringManagerSchema,
		delegationSchema,
		delegationFormSchema,
		delegationRolesKey,
		isDelegated,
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
