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
import {IUserRolesItemGetModel} from '../../models/user-roles.interface';

export const usePermissionsForm = (props?: {
	id?: string;
}): {
	form: ReturnType<typeof useZodForm<IPermissionsForm>>;
	permissions: IPermissionCategory[] | undefined;
	groupedPermissions:
		| Record<string, Record<string, IPermission[]>>
		| undefined;
	isLoading: boolean;
	role: IUserRolesItemGetModel | undefined;
} => {
	const {id} = props || {id: undefined};

	const {data: rawData, isLoading} = useKbFetch<
		(Omit<IPermissionCategory, 'key' | 'label'> & {_id: string})[]
			>({
				url: ROLES_LINKS.GET_PERMISSIONS
			});

	const {data: role, isLoading: isLoadingRole} =
		useKbFetch<IUserRolesItemGetModel>({
			url: id ? ROLES_LINKS.GET_ROLE(id) : ''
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

	const applyRoleToForm = useCallback(() => {
		if (!role) return;
		form.reset({
			name: role.name,
			permissions: role.permissions?.map((p) =>
				typeof p === 'string' ? p : p._id
			)
		});
	}, [form, role]);

	useEffect(() => {
		applyRoleToForm();
	}, [applyRoleToForm]);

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
		if (!permissions) return undefined;

		return permissions.reduce(
			(
				acc: Record<string, Record<string, IPermission[]>>,
				category: IPermissionCategory
			) => {
				if (category.permissions) {
					acc[category.key] = category.permissions.reduce(
						(
							groupAcc: Record<string, IPermission[]>,
							permission: IPermission
						) => {
							if (!permission.name) {
								return groupAcc;
							}
							const groupName = permission.name.split('_')[0];
							if (!groupAcc[groupName]) {
								groupAcc[groupName] = [];
							}
							groupAcc[groupName].push(permission);

							return groupAcc;
						},
						{} as Record<string, IPermission[]>
					);
				}

				return acc;
			},
			{} as Record<string, Record<string, IPermission[]>>
		);
	}, [permissions]);

	return {
		form,
		permissions,
		groupedPermissions,
		isLoading: isLoading || isLoadingRole,
		role
	};
};
