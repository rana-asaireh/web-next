'use client';

import {useMemo} from 'react';
import {useSubmitRole} from '@settings/_lib/hooks/user-roles/use-submit-role';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {
	IPermission,
	IPermissionCategory,
	IPermissionsForm
} from '../../models/permissions.interface';
import {useTranslations} from 'next-intl';
import {InputSchema} from '@bloovo/web-core/ui';
import {getPermissionsFormSchema} from '../../utils/permissions-form-schema';

interface IUseRolePermissionsFormVmOptions {
	form: ReturnType<typeof useZodForm<IPermissionsForm>>;
	isUpdate?: boolean;
	id?: string;
	permissions?: IPermissionCategory[];
	groupedPermissions?: Record<string, Record<string, IPermission[]>>;
	isLoading?: boolean;
	role?: {name?: string; permissions?: Array<string | {_id: string}>};
}

export function useRolePermissionsFormVM(
	options: IUseRolePermissionsFormVmOptions
): {
	form: ReturnType<typeof useZodForm<IPermissionsForm>>;
	inputSchema: InputSchema[];
	permissions: IPermissionCategory[] | undefined;
	groupedPermissions:
		| Record<string, Record<string, IPermission[]>>
		| undefined;
	isLoading: boolean;
	isSubmitDisabled: boolean;
	handleSubmit: () => void;
	role: IUseRolePermissionsFormVmOptions['role'];
} {
	const {
		form,
		isUpdate,
		id,
		permissions,
		groupedPermissions,
		isLoading = false,
		role
	} = options;

	const {handleFormSubmit} = useSubmitRole(form, isUpdate, id);
	const t = useTranslations('user_roles_settings');

	const inputSchema: InputSchema[] = useMemo(
		() => getPermissionsFormSchema({t}),
		[t]
	);

	const values = form.watch(['name', 'permissions']);
	const isSubmitDisabled = useMemo(() => {
		const name = values[0] as string | undefined;
		const selectedPermissions = values[1] as string[] | undefined;

		return (
			!name || !selectedPermissions || selectedPermissions.length === 0
		);
	}, [values]);

	return {
		form,
		inputSchema,
		permissions,
		groupedPermissions,
		isLoading,
		isSubmitDisabled,
		handleSubmit: handleFormSubmit,
		role
	};
}
