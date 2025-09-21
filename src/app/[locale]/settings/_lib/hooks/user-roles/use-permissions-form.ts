'use client';

import {useMemo} from 'react';

import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {InputSchema} from '@bloovo/web-core/ui';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {ROLES_LINKS} from '@settings/_lib/constants/api';

import {
	IPermission,
	IPermissionCategory
} from '../../models/permissions.interface';

export interface IPermissionsForm {
	name: string;
	name_ar: string;
	permissions: string[];
}

export const usePermissionsForm = (): {
	form: ReturnType<typeof useZodForm<IPermissionsForm>>;
	permissions: IPermissionCategory[] | undefined;
	groupedPermissions:
		| Record<string, Record<string, IPermission[]>>
		| undefined;
	isLoading: boolean;
} => {
	const {data: rawData, isLoading} = useKbFetch<
		(Omit<IPermissionCategory, 'key' | 'label'> & {_id: string})[]
			>({
				url: ROLES_LINKS.GET_PERMISSIONS
			});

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

	const inputSchema: InputSchema[] = [
		{
			name: 'name',
			inputType: INPUT_TYPE.TEXT
		},
		{
			name: 'name_ar',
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

	return {
		form,
		permissions,
		groupedPermissions,
		isLoading
	};
};
