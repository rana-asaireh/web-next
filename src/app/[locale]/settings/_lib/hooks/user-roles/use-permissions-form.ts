'use client';

import {useCallback, useEffect, useMemo} from 'react';

import {InputSchema} from '@bloovo/web-core/ui';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {ROLES_LINKS} from '@settings/_lib/constants/api';
import {
	IPermission,
	IPermissionCategory,
	IPermissionsForm
} from '../../models/permissions.interface';
import {
	IUsePermissionsForm,
	IUserRolesItemGetModel
} from '@settings/_lib/models/user-roles.interface';
import {useTranslations} from 'next-intl';
import {getPermissionsFormSchema} from '../../utils/permissions-form-schema';
import {useSubmitRole} from './use-submit-role';

/**
 * Builds the role permissions form state and supporting data.
 *
 * Fetches permission categories and (optionally) a role by `id` to prefill the form.
 * Normalizes categories into a list with `key`/`label` and derives `getGroupedPermissions`
 * for UI rendering (e.g., grouping by the prefix before "_").
 *
 * @param {{ id?: string }} [props]
 *        Optional role id. When provided, the hook loads the role and resets the
 *        form with its `name` and `permissions`.
 *
 * @returns {IUsePermissionsForm}
 *          - form: Zod-enabled react-hook-form instance for `IPermissionsForm`
 *          - getPermissionCategories: normalized permission categories with `key` and `label`
 *          - getGroupedPermissions: Record<categoryKey, Record<groupName, IPermission[]>>
 *          - isLoading: combined loading state for permissions and role
 *          - role: fetched role details when `id` is provided
 *
 * @example
 * ```ts
 * const { form, getPermissionCategories, getGroupedPermissions, isLoading, role } = usePermissionsForm({ id });
 * ```
 */
export const usePermissionsForm = (props?: {
	id?: string;
}): IUsePermissionsForm => {
	const {id} = props || {id: undefined};

	const {data: rawData, isLoading} = useKbFetch<
		(Omit<IPermissionCategory, 'key' | 'label'> & {_id: string})[]
			>({
				url: ROLES_LINKS.GET_PERMISSIONS
			});

	const {data: role, isLoading: isLoadingRole} =
		useKbFetch<IUserRolesItemGetModel>({
			url: id ? ROLES_LINKS.GET_USER_ROLE(id) : ''
		});
	const t = useTranslations('user_roles_settings');

	const inputSchema: InputSchema[] = [
		{...getPermissionsFormSchema({t})}
		// {
		// 	name: 'permissions',
		// 	inputType: INPUT_TYPE.CUSTOM
		// }
	];

	const form = useZodForm<IPermissionsForm>({
		inputSchema,
		defaultValues: {
			permissions: []
		},
		mode: 'all'
	});

	// Submit handler wired to create/update role based on id presence
	const {handleFormSubmit} = useSubmitRole(form, Boolean(id), id);

	// Compute disabled state based on watched fields
	const formState = form.watch(['name', 'permissions']);
	const isSubmitDisabled = useMemo(() => {
		const name = formState[0] as string | undefined;
		const selectedPermissions = formState[1] as string[] | undefined;

		return (
			!name || !selectedPermissions || selectedPermissions.length === 0
		);
	}, [formState]);

	/**
	 * Initializes form values when editing an existing role.
	 */
	const initRoles = useCallback(() => {
		if (!role) return;
		form.reset({
			name: role.name,
			permissions: role.permissions?.map((permission) =>
				typeof permission === 'string' ? permission : permission._id
			)
		});
	}, [form, role]);

	useEffect(() => {
		initRoles();
	}, [initRoles]);

	/**
	 * Maps raw permissions API response to normalized categories with key/label.
	 */
	const permissionCategories = useMemo<IPermissionCategory[]>(() => {
		if (!rawData) return [];

		return rawData.map(
			(
				item: Omit<IPermissionCategory, 'key' | 'label'> & {_id: string}
			) => ({
				...item,
				key: item._id,
				label: item._id
			})
		);
	}, [rawData]);

	/**
	 * Derives grouped permissions per category, keyed by group name (prefix before "_").
	 */
	const getGroupedPermissions = useMemo(() => {
		if (
			!Array.isArray(permissionCategories) ||
			permissionCategories.length === 0
		)
			return undefined;
		const result: Record<string, Record<string, IPermission[]>> = {};
		for (const category of permissionCategories) {
			const {key, permissions: perms} = category;
			if (!key || !Array.isArray(perms) || perms.length === 0) continue;
			const groups: Record<string, IPermission[]> = {};
			for (const perm of perms) {
				const name = perm.name;
				if (!name) continue;
				// Extract the prefix before "_" to define a group
				const [groupName] = name.split('_');
				(groups[groupName] ??= []).push(perm);
			}
			result[key] = groups;
		}

		return result;
	}, [permissionCategories]);

	return {
		form,
		getPermissionCategories: permissionCategories,
		getGroupedPermissions,
		isLoading: isLoading || isLoadingRole,
		role,
		isSubmitDisabled,
		handleSubmit: handleFormSubmit
	};
};
