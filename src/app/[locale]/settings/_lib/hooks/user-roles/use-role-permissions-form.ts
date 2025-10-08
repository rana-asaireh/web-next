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

export function useRolePermissionsForm(
	options: IUseRolePermissionsFormOptions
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
	role: IUseRolePermissionsFormOptions['role'];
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
		groupedPermissions,
		isLoading,
		isSubmitDisabled: isSubmitDisabled(),
		handleSubmit: handleFormSubmit,
		role
	};
}
