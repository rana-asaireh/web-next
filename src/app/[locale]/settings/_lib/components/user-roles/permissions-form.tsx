'use client';

import React from 'react';
import {Flex, Grid, Loader, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {Controller, FormProvider} from 'react-hook-form';
import {
	IPermissionsForm,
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
			<form onSubmit={form.handleSubmit(handleSubmit)}>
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

					<Text size="md" fw={400} my="lg">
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
								loading: isCreatingRole,
								label: t('create_button'),
								fullWidth: false
							}}
						/>
					</Flex>
				</KbListPrimaryCard>
			</form>
		</FormProvider>
	);
};
