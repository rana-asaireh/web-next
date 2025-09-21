'use client';

import React, {useEffect} from 'react';
import {Flex, Grid, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {Controller, FormProvider} from 'react-hook-form';
import {
	IPermission,
	IPermissionsFormProps
} from '@settings/_lib/models/permissions.interface';
import {
	KbButton,
	KbInputsRenderer,
	KbListPrimaryCard
} from '@bloovo/web-core/ui';
import {PermissionsTabs} from './permissions-tabs';
import {getPermissionsFormSchema} from '../../utils/permissions-form-schema';
import {useCreateRole} from '../../hooks/user-roles/use-create-role';
import {PermissionsFormSkeleton} from './permissions-form-skeleton';

export const PermissionsForm = ({
	form,
	permissions,
	groupedPermissions,
	isLoading,
	isUpdate,
	id,
	role
}: IPermissionsFormProps): React.ReactElement => {
	const t = useTranslations('user_roles_settings');
	const permissionsFormSchema = getPermissionsFormSchema({t});
	const {watch} = form;
	const name = watch('name');
	const permissionsValues = watch('permissions');
	const {handleFormSubmit} = useCreateRole(form, isUpdate, id);
	useEffect(() => {
		if (role) {
			form.reset({
				name: role.name,
				permissions: role.permissions?.map((p: string | IPermission) =>
					typeof p === 'string' ? p : p._id
				)
			});
		}
	}, [role, form]);
	if (isLoading) {
		return <PermissionsFormSkeleton />;
	}

	return (
		<FormProvider {...form}>
			<form onSubmit={handleFormSubmit}>
				<KbListPrimaryCard schema={{p: 'lg'}}>
					<Grid>
						{permissionsFormSchema.map((inputSchema) => (
							<Grid.Col
								key={inputSchema.name}
								span={inputSchema.columnsSpan}
							>
								<KbInputsRenderer inputSchema={inputSchema} />
							</Grid.Col>
						))}
					</Grid>

					<Text size="md" fw={500} my="lg">
						{t('tabs')}
					</Text>

					{permissions &&
						permissions.length > 0 &&
						groupedPermissions && (
						<Controller
							name="permissions"
							control={form.control}
							render={({field}) => (
								<PermissionsTabs
									field={field}
									permissions={permissions}
									groupedPermissions={groupedPermissions}
								/>
							)}
						/>
					)}
					<Flex justify="flex-end">
						<KbButton
							schema={{
								type: 'submit',
								disabled:
									!name || permissionsValues?.length === 0,
								label: t(
									isUpdate ? 'update_button' : 'create_button'
								),
								fullWidth: false
							}}
						/>
					</Flex>
				</KbListPrimaryCard>
			</form>
		</FormProvider>
	);
};
