'use client';

import {useCallback, useEffect, useMemo} from 'react';

import {INPUT_TYPE} from '@bloovo/web-core/constants';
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

	const inputSchema: InputSchema[] = [
		{
			name: 'name',
			inputType: INPUT_TYPE.TEXT
		},
		{
			name: 'permissions',
			inputType: INPUT_TYPE.CUSTOM
		}
	];

	const form = useZodForm<IPermissionsForm>({
		inputSchema,
		defaultValues: {
			permissions: []
		}
	});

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

	const permissions = useMemo(() => {
		if (!rawData) return undefined;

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

	const groupedPermissions = useMemo(() => {
		if (!Array.isArray(permissions) || permissions.length === 0)
			return undefined;
		const result: Record<string, Record<string, IPermission[]>> = {};
		for (const category of permissions) {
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
	}, [permissions]);

	return {
		form,
		permissions,
		groupedPermissions,
		isLoading: isLoading || isLoadingRole,
		role
	};
};
