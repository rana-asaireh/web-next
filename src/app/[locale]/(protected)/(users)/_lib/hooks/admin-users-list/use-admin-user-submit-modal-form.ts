import {useEffect, useMemo} from 'react';
import {useWatch} from 'react-hook-form';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {IUserModalFormValues, IUseAdminUserSubmitModalFormReturn} from '@users/_lib/models/admin-users-list.interface';
import {
	getAdminUsersDelegationFormSchema,
	getAdminUsersDelegationToggleSchema,
	getAdminUsersHiringManagerConfigSchema,
	getAdminUserModalBaseSchema
} from '@users/_lib/utils/admin-users-list-settings-schema';
import {useLocale, useTranslations} from 'next-intl';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';
import {IRole} from '@users/_lib/models/user-data.interface';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';

/**
 * Manages form state and delegation logic for the admin user modal.
 *
 * This hook handles:
 * - Form initialization with combined schemas (base, hiring manager, delegation)
 * - Reactive delegation form schema based on user selections
 * - Automatic filtering of invalid delegation roles when user roles change
 * - Date range validation for delegation period
 * - Error clearing when delegation is toggled off
 *
 * @returns Form methods, dynamic delegation schema, and a key for forcing dropdown re-renders.
 */
export const useAdminUserSubmitModalForm = (): IUseAdminUserSubmitModalFormReturn => {
	const t = useTranslations('users_list');
	const {settings} = useWebsiteSettings();
	const {delegation_feature} = settings || {};
	const locale = useLocale().toUpperCase() as LANGUAGES_ABBREVIATION;
	// Initialize schema configurations for different form sections
	const baseSchema = getAdminUserModalBaseSchema({t, locale});
	const hiringManagerSchema = getAdminUsersHiringManagerConfigSchema({t});
	const delegationToggleSchema = getAdminUsersDelegationToggleSchema({t});
	// Initialize form with combined schemas from all sections
	const methods = useZodForm<IUserModalFormValues>({
		inputSchema: [
			...baseSchema,
			...hiringManagerSchema,
			delegationToggleSchema,
			...getAdminUsersDelegationFormSchema({
				t,
				isNotSpecified: false,
				locale
			})
		],
		shouldUnregister: false
	});

	// define watchers for form values that will needed in runtime changes
	const [selectedUserRoles, isDelegationNotSpecified, delegationRoles, delegationFrom, rawIsDelegated] = useWatch({
		control: methods.control,
		name: ['roles', 'delegation_not_specified', 'delegation_roles', 'delegation_from', 'is_delegated']
	}) as [string[], boolean, string[], string | undefined, boolean | undefined];

	const isDelegated = !!rawIsDelegated;
	const delegatedUserId = methods.getValues('_id') as string;
	const {data: rolesOptions = []} = useKbFetch<IRole[]>({
		url: ADMIN_USERS_APIS.GET_USERS_ROLES_BY_IDS({ids: selectedUserRoles || []}),
		shouldHitApi: delegation_feature && !!selectedUserRoles?.length
	});
	// Dynamically rebuild delegation schema when relevant form values change
	const delegationFormSchema = getAdminUsersDelegationFormSchema({
		t,
		isNotSpecified: isDelegationNotSpecified,
		delegationFrom,
		rolesOptions: selectedUserRoles?.length ? rolesOptions : [],
		delegatedUserId,
		locale
	});

	/**
	 * Removes delegation roles that are no longer valid based on the current user roles selection.
	 * Clears all delegation roles if no user roles are selected.
	 */
	const filterInvalidDelegationRoles = () => {
		if (!Array.isArray(delegationRoles) || delegationRoles.length === 0) {
			return;
		}

		// If no roles selected, clear all delegation roles
		if (!Array.isArray(selectedUserRoles) || selectedUserRoles.length === 0) {
			methods.setValue('delegation_roles', [], {
				shouldValidate: true,
				shouldDirty: true
			});

			return;
		}

		// Filter delegation roles to only include roles that exist in selected user roles
		const validDelegationRoles = delegationRoles.filter((role) => selectedUserRoles.includes(role));

		if (validDelegationRoles.length !== delegationRoles.length) {
			methods.setValue('delegation_roles', validDelegationRoles, {
				shouldValidate: true,
				shouldDirty: true
			});
		}
	};

	// Sync delegation roles whenever user roles change
	useEffect(() => {
		filterInvalidDelegationRoles();
	}, [selectedUserRoles, delegationRoles, methods]);

	/**
	 * Clears the delegation end date field when "not specified" is checked.
	 */
	const clearDelegationToField = () => {
		if (isDelegationNotSpecified) {
			methods.clearErrors('delegation_to');
			methods.setValue('delegation_to', undefined, {
				shouldValidate: false
			});
		}
	};

	// Clear end date when "not specified" checkbox is enabled
	useEffect(() => {
		clearDelegationToField();
	}, [isDelegationNotSpecified, methods]);

	/**
	 * Clears all validation errors from delegation-related fields.
	 */
	const clearDelegationErrors = () => {
		methods.clearErrors([
			'delegation_delegatee',
			'delegation_roles',
			'delegation_from',
			'delegation_to',
			'delegation_not_specified'
		]);
	};

	// Reset delegation errors when delegation is disabled
	useEffect(() => {
		if (!isDelegated) clearDelegationErrors();
	}, [isDelegated, methods]);

	// Unique key to force delegation roles dropdown re-render when user roles change
	const delegationRolesKey = useMemo(
		() => `delegation_roles_${Array.isArray(selectedUserRoles) ? selectedUserRoles.join('_') : 'empty'}`,
		[selectedUserRoles]
	);

	return {
		methods,
		delegationFormSchema,
		delegationRolesKey,
		isDelegated
	};
};
