'use client';

import React from 'react';
import {Flex, Grid, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {Controller, FormProvider} from 'react-hook-form';
import {IPermissionsFormProps} from '@settings/_lib/models/permissions.interface';
import {
	KbButton,
	KbInputsRenderer,
	KbListPrimaryCard
} from '@bloovo/web-core/ui';
import {PermissionsTabs} from './permissions-tabs';
import {PermissionsFormSkeleton} from './permissions-form-skeleton';
import {useRolePermissionsFormVM} from '../../hooks/user-roles/use-role-permissions-form-vm';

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
	const {isSubmitDisabled, handleSubmit, inputSchema} =
		useRolePermissionsFormVM({
			form,
			isUpdate,
			id,
			permissions,
			groupedPermissions,
			isLoading,
			role
		});
	if (isLoading) {
		return <PermissionsFormSkeleton />;
	}

	return (
		<FormProvider {...form}>
			<form onSubmit={handleSubmit}>
				<KbListPrimaryCard schema={{p: 'lg'}}>
					<Grid>
						{inputSchema.map((schema) => (
							<Grid.Col
								key={schema.name}
								span={schema.columnsSpan}
							>
								<KbInputsRenderer inputSchema={schema} />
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
								disabled: isSubmitDisabled,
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
