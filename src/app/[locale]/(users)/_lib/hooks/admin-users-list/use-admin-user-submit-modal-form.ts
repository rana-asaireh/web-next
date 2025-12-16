import {useEffect, useMemo} from 'react';
import {useWatch} from 'react-hook-form';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {IUserModalFormValues, IUseAdminUserSubmitModalFormReturn} from '@users/_lib/models/admin-users-list.interface';
import dayjs from 'dayjs';
import {
	getAdminUsersDelegationFormSchema,
	getAdminUsersDelegationToggleSchema,
	getAdminUsersHiringManagerConfigSchema,
	getAdminUserModalBaseSchema
} from '@users/_lib/utils/admin-users-list-settings-schema';
import {useTranslations} from 'next-intl';
import {useCurrentUserContext} from '@/providers/current-user-provider';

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
	// Initialize schema configurations for different form sections
	const baseSchema = getAdminUserModalBaseSchema({t});
	const hiringManagerSchema = getAdminUsersHiringManagerConfigSchema({t});
	const delegationToggleSchema = getAdminUsersDelegationToggleSchema({t});
	const {userFullData} = useCurrentUserContext();
	const {_id: currentUserId} = userFullData || {};
	// Initialize form with combined schemas from all sections
	const methods = useZodForm<IUserModalFormValues>({
		inputSchema: [
			...baseSchema,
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

	// define watchers for form values that will needed in runtime changes
	const [selectedUserRoles, isDelegationNotSpecified, delegationRoles, delegationFrom, rawIsDelegated] = useWatch({
		control: methods.control,
		name: ['roles', 'delegation_not_specified', 'delegation_roles', 'delegation_from', 'is_delegated']
	}) as [string[], boolean, string[], string | undefined, boolean | undefined];

	const isDelegated = !!rawIsDelegated;

	// Dynamically rebuild delegation schema when relevant form values change
	const delegationFormSchema = useMemo(
		() =>
			getAdminUsersDelegationFormSchema({
				t,
				isNotSpecified: isDelegationNotSpecified,
				selectedUserRoles: Array.isArray(selectedUserRoles) ? selectedUserRoles : [],
				delegationFrom,
				currentUserId
			}),
		[t, isDelegationNotSpecified, selectedUserRoles, delegationFrom]
	);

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
	 * Validates that the delegation start date is before the end date.
	 * Clears the end date if the range becomes invalid.
	 */
	const validateDelegationDateRange = () => {
		const currentDelegationTo = methods.getValues('delegation_to');
		if (!currentDelegationTo) return;

		const fromDate = dayjs(delegationFrom);
		const toDate = dayjs(currentDelegationTo);

		const isInvalidDate = fromDate.isAfter(toDate) || fromDate.isSame(toDate);

		if (isInvalidDate) {
			methods.clearErrors('delegation_to');
			methods.setValue('delegation_to', '', {
				shouldValidate: false
			});
		}
	};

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

	// Validate date range whenever the start date changes
	useEffect(() => {
		if (delegationFrom) validateDelegationDateRange();
	}, [delegationFrom, methods]);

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
		delegationRolesKey
	};
};
