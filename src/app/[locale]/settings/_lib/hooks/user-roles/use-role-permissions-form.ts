'use client';

import {useMemo} from 'react';
import {useSubmitRole} from '@settings/_lib/hooks/user-roles/use-submit-role';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {
	IPermission,
	IPermissionCategory,
	IPermissionsForm
} from '@settings/_lib/models/permissions.interface';
import {useTranslations} from 'next-intl';
import {InputSchema} from '@bloovo/web-core/ui';
import {getPermissionsFormSchema} from '@settings/_lib/utils/permissions-form-schema';
import {IUseRolePermissionsFormOptions} from '@settings/_lib/models/user-roles.interface';

/**
 * Builds the role permissions form inputs and submission handlers.
 *
 * Accepts an existing Zod-enabled form instance and supporting data (permissions,
 * grouped permissions, role details) to drive the permissions create/update UI.
 * Derives `inputSchema` from translations, computes `isSubmitDisabled` from the
 * watched form fields, and exposes a `handleSubmit` callback wired to role submit logic.
 *
 * @param {IUseRolePermissionsFormOptions} options
 *        - form: Zod-enabled react-hook-form instance for `IPermissionsForm`
 *        - isUpdate: When true, the submit handler updates an existing role
 *        - id: Optional role id used by the submit handler in update scenarios
 *        - permissions: Permission categories used by the UI
 *        - getGroupedPermissions: Record<categoryKey, Record<groupName, IPermission[]>>
 *        - isLoading: External loading state to gate rendering
 *        - role: Prefilled role details (e.g., { name, permissions })
 *
 * @returns {{
 *   form: ReturnType<typeof useZodForm<IPermissionsForm>>,
 *   inputSchema: InputSchema[],
 *   permissions: IPermissionCategory[] | undefined,
 *   getGroupedPermissions: Record<string, Record<string, IPermission[]>> | undefined,
 *   isLoading: boolean,
 *   isSubmitDisabled: boolean,
 *   handleSubmit: () => void,
 *   role: IUseRolePermissionsFormOptions['role']
 * }}
 *          - form: The provided form instance
 *          - inputSchema: Render schema for `KbInputsRenderer`
 *          - permissions: Permission categories for the UI
 *          - getGroupedPermissions: Grouped permissions for the active category
 *          - isLoading: Loading flag to coordinate UI states
 *          - isSubmitDisabled: True until name and at least one permission are selected
 *          - handleSubmit: Submits the form using role create/update logic
 *          - role: Prefilled role details when available
 *
 * @example
 * ```ts
 * const {
 *   form,
 *   inputSchema,
 *   permissions,
 *   getGroupedPermissions,
 *   isLoading,
 *   isSubmitDisabled,
 *   handleSubmit,
 *   role
 * } = useRolePermissionsForm({
 *   form,
 *   isUpdate: Boolean(id),
 *   id,
 *   permissions,
 *   getGroupedPermissions,
 *   isLoading,
 *   role
 * });
 * ```
 */
export function useRolePermissionsForm(
	options: IUseRolePermissionsFormOptions
): {
	form: ReturnType<typeof useZodForm<IPermissionsForm>>;
	inputSchema: InputSchema[];
	permissions: IPermissionCategory[] | undefined;
	getGroupedPermissions:
		| Record<string, Record<string, IPermission[]>>
		| undefined;
	isLoading: boolean;
	isSubmitDisabled: boolean;
	handleSubmit: () => void;
	role: IUseRolePermissionsFormOptions['role'];
} {
	const {
		form,
		isUpdate,
		id,
		permissions,
		getGroupedPermissions,
		isLoading = false,
		role
	} = options;

	const {handleFormSubmit} = useSubmitRole(form, isUpdate, id);
	const t = useTranslations('user_roles_settings');

	const inputSchema: InputSchema[] = useMemo(
		() => getPermissionsFormSchema({t}),
		[t]
	);

	const formState = form.watch(['name', 'permissions']);
	const isSubmitDisabled = () => {
		const name = formState[0] as string | undefined;
		const selectedPermissions = formState[1] as string[] | undefined;

		return (
			!name || !selectedPermissions || selectedPermissions.length === 0
		);
	};

	return {
		form,
		inputSchema,
		permissions,
		getGroupedPermissions,
		isLoading,
		isSubmitDisabled: isSubmitDisabled(),
		handleSubmit: handleFormSubmit,
		role
	};
}
