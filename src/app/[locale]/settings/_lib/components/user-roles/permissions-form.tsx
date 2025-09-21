'use client';

import React from 'react';
import {Button, Grid, Loader, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {Controller, ControllerRenderProps, FormProvider} from 'react-hook-form';
import {IPermissionsFormProps} from '@settings/_lib/models/permissions.interface';
import {IPermissionsForm} from '../../hooks/user-roles/use-permissions-form';
import {KbInputsRenderer, KbListPrimaryCard} from '@bloovo/web-core/ui';
import {PermissionsTabs} from './permissions-tabs';
import {getPermissionsFormSchema} from '../../utils/permissions-form-schema';
import {useCreateRole} from '../../hooks/user-roles/use-create-role';

export const PermissionsForm = ({
	form,
	permissions,
	groupedPermissions,
	isLoading
}: IPermissionsFormProps): React.ReactElement => {
	const t = useTranslations('user_roles_settings');
	const permissionsFormSchema = getPermissionsFormSchema({t});
	const {watch} = form;
	const name = watch('name');
	const permissionsValues = watch('permissions');
	const {createRole, isLoading: isCreatingRole} = useCreateRole();

	if (isLoading) {
		return <Loader />;
	}

	const handleSubmit = (data: IPermissionsForm) => {
		const payload = {
			name: data.name,
			permissions: data.permissions.map((p: string) => ({_id: p}))
		};
		createRole(payload);
	};

	return (
		<FormProvider {...form}>
			<KbListPrimaryCard>
				<form onSubmit={form.handleSubmit(handleSubmit)}>
					<Grid>
						{permissionsFormSchema.map((inputSchema) => (
							<KbInputsRenderer
								key={inputSchema.name}
								inputSchema={inputSchema}
							/>
						))}
					</Grid>

					<Text size="lg" fw={700} mt="lg">
						{t('permissions')}
					</Text>

					{permissions &&
						permissions.length > 0 &&
						groupedPermissions && (
						<Controller
							name="permissions"
							control={form.control}
							render={({
								field
							}: {
									field: ControllerRenderProps<
										IPermissionsForm,
										'permissions'
									>;
								}) => (
								<PermissionsTabs
									field={field}
									permissions={permissions}
									groupedPermissions={groupedPermissions}
								/>
							)}
						/>
					)}

					<Button
						type="submit"
						mt="lg"
						disabled={!name || permissionsValues?.length === 0}
						loading={isCreatingRole}
					>
						Show Data
					</Button>
				</form>
			</KbListPrimaryCard>
		</FormProvider>
	);
};
